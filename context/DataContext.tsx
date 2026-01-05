import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppData, AssetItem, DebtItem, Snapshot, AssetCategory, DebtCategory, CsvImportRow, Currency } from '../types';
import { SEED_DATA, SEED_USER_ID } from '../constants';
import { calculateDepreciation, calculateSnapshotTotals } from '../utils/financials';
import { format, parseISO, subMonths } from 'date-fns';
import { useAuth } from './AuthContext';

interface DataContextType {
  data: AppData;
  isLoading: boolean;
  addAsset: (asset: AssetItem) => void;
  updateAsset: (asset: AssetItem) => void;
  deleteAsset: (id: string) => void;
  addDebt: (debt: DebtItem) => void;
  updateDebt: (debt: DebtItem) => void;
  deleteDebt: (id: string) => void;
  saveSnapshot: (snapshot: Snapshot) => void;
  deleteSnapshot: (date: string) => void;
  importData: (csvText: string) => { success: boolean; message: string };
  resetData: () => void;
  getPrevMonthValues: (currentDate: string) => { 
    assets: Record<string, number>, 
    debts: Record<string, number>,
    previousCurrency?: Currency
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [data, setData] = useState<AppData>({ assets: [], debts: [], snapshots: [] });
  const [isLoading, setIsLoading] = useState(true);

  // Storage key depends on user ID
  const storageKey = user ? `fyntr_data_${user.id}` : null;

  const sortSnapshots = (snaps: Snapshot[]) => {
    return snaps.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  useEffect(() => {
    if (!user || !storageKey) {
      setIsLoading(true);
      return;
    }

    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsedData = JSON.parse(stored);
        setData({
            ...parsedData,
            snapshots: sortSnapshots(parsedData.snapshots)
        });
      } catch (e) {
        console.error("Failed to parse stored data", e);
        setData({ assets: [], debts: [], snapshots: [] });
      }
    } else {
        // If no data exists for this user...
        // AND if this user is the specific "Tayo" account, load the seed data.
        if (user.id === SEED_USER_ID) {
             setData({ 
                assets: SEED_DATA.assets as AssetItem[], 
                debts: SEED_DATA.debts as DebtItem[], 
                snapshots: sortSnapshots(SEED_DATA.snapshots as Snapshot[]) 
            });
        } else {
            // For other beta testers/users, start fresh (or empty)
            setData({ assets: [], debts: [], snapshots: [] });
        }
    }
    setIsLoading(false);
  }, [user, storageKey]);

  useEffect(() => {
    if (!isLoading && storageKey && user) {
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
  }, [data, isLoading, storageKey, user]);

  const addAsset = (asset: AssetItem) => {
    setData(prev => ({ ...prev, assets: [...prev.assets, asset] }));
  };

  const updateAsset = (asset: AssetItem) => {
    setData(prev => ({ ...prev, assets: prev.assets.map(a => a.id === asset.id ? asset : a) }));
  };

  const deleteAsset = (id: string) => {
    setData(prev => ({
      ...prev,
      assets: prev.assets.filter(a => a.id !== id),
      snapshots: prev.snapshots.map(s => {
        const newVals = { ...s.assetValues };
        delete newVals[id];
        return { ...s, assetValues: newVals, ...calculateSnapshotTotals(newVals, s.debtValues) };
      })
    }));
  };

  const addDebt = (debt: DebtItem) => {
    setData(prev => ({ ...prev, debts: [...prev.debts, debt] }));
  };

  const updateDebt = (debt: DebtItem) => {
    setData(prev => ({ ...prev, debts: prev.debts.map(d => d.id === debt.id ? debt : d) }));
  };

  const deleteDebt = (id: string) => {
    setData(prev => ({
      ...prev,
      debts: prev.debts.filter(d => d.id !== id),
      snapshots: prev.snapshots.map(s => {
        const newVals = { ...s.debtValues };
        delete newVals[id];
        return { ...s, debtValues: newVals, ...calculateSnapshotTotals(s.assetValues, newVals) };
      })
    }));
  };

  const saveSnapshot = (snapshot: Snapshot) => {
    setData(prev => {
      const existingIndex = prev.snapshots.findIndex(s => s.date === snapshot.date);
      let newSnapshots = [...prev.snapshots];
      
      const { totalAssets, totalDebts, netWorth } = calculateSnapshotTotals(snapshot.assetValues, snapshot.debtValues);
      const computedSnapshot: Snapshot = { 
        ...snapshot, 
        totalAssets, 
        totalDebts, 
        netWorth,
        currency: snapshot.currency || 'EUR'
      };

      if (existingIndex >= 0) {
        newSnapshots[existingIndex] = computedSnapshot;
      } else {
        newSnapshots.push(computedSnapshot);
      }
      return { ...prev, snapshots: sortSnapshots(newSnapshots) };
    });
  };

  const deleteSnapshot = (date: string) => {
    setData(prev => ({
        ...prev,
        snapshots: prev.snapshots.filter(s => s.date !== date)
    }));
  };

  const getPrevMonthValues = (currentDate: string) => {
    try {
        const dateObj = parseISO(currentDate);
        const prevDateObj = subMonths(dateObj, 1);
        const prevDateStr = format(prevDateObj, 'yyyy-MM-01');
        
        const prevSnapshot = data.snapshots.find(s => s.date === prevDateStr);
        
        const assetVals: Record<string, number> = {};
        const debtVals: Record<string, number> = {};

        data.assets.forEach(asset => {
            if (!asset.isActive) return;
            if (asset.valuationType === 'depreciating') {
                assetVals[asset.id] = calculateDepreciation(asset, currentDate);
            } else if (prevSnapshot && prevSnapshot.assetValues[asset.id] !== undefined) {
                assetVals[asset.id] = prevSnapshot.assetValues[asset.id];
            }
        });

        data.debts.forEach(debt => {
            if (!debt.isActive) return;
            if (prevSnapshot && prevSnapshot.debtValues[debt.id] !== undefined) {
                debtVals[debt.id] = prevSnapshot.debtValues[debt.id];
            }
        });

        return { 
          assets: assetVals, 
          debts: debtVals, 
          previousCurrency: prevSnapshot?.currency 
        };

    } catch (e) {
        return { assets: {}, debts: {} };
    }
  };

  const resetData = () => {
    setData({ assets: [], debts: [], snapshots: [] });
  };

  const parseFlexibleFloat = (str: string): number => {
    if (!str) return 0;
    let clean = str.replace(/[€$£\s]/g, '');
    const hasComma = clean.includes(',');
    const hasDot = clean.includes('.');
    
    if (hasComma) {
      if (hasDot) {
        if (clean.indexOf('.') < clean.indexOf(',')) {
             clean = clean.replace(/\./g, '').replace(',', '.');
        } else {
             clean = clean.replace(/,/g, '');
        }
      } else {
         clean = clean.replace(',', '.');
      }
    }
    const val = parseFloat(clean);
    return isNaN(val) ? 0 : val;
  };

  const importData = (csvText: string): { success: boolean; message: string } => {
    try {
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) return { success: false, message: "CSV is empty or invalid" };

      const newAssets: AssetItem[] = [...data.assets];
      const newDebts: DebtItem[] = [...data.debts];
      const snapshotMap: Record<string, { assets: Record<string, number>, debts: Record<string, number> }> = {};

      const findAssetId = (name: string, category: string): string => {
        let match = newAssets.find(a => a.name.toLowerCase() === name.toLowerCase());
        if (!match) {
          const newId = `imported_a_${Date.now()}_${Math.floor(Math.random()*1000)}`;
          match = {
            id: newId,
            name: name,
            categoryId: (Object.values(AssetCategory).includes(category as AssetCategory) ? category as AssetCategory : AssetCategory.Other),
            valuationType: 'manual',
            currency: 'EUR',
            isActive: true
          };
          newAssets.push(match);
        }
        return match.id;
      };

      const findDebtId = (name: string, category: string): string => {
        let match = newDebts.find(d => d.name.toLowerCase() === name.toLowerCase());
        if (!match) {
          const newId = `imported_d_${Date.now()}_${Math.floor(Math.random()*1000)}`;
          match = {
            id: newId,
            name: name,
            categoryId: (Object.values(DebtCategory).includes(category as DebtCategory) ? category as DebtCategory : DebtCategory.Other),
            balanceType: 'manual',
            currency: 'EUR',
            isActive: true
          };
          newDebts.push(match);
        }
        return match.id;
      };

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const cols = line.split(',').map(c => c.trim());
        if (cols.length < 5) continue;

        const [date, type, name, category, valStr] = cols;
        const value = parseFlexibleFloat(valStr);

        if (!snapshotMap[date]) {
          snapshotMap[date] = { assets: {}, debts: {} };
        }

        if (type.toLowerCase() === 'asset') {
          const id = findAssetId(name, category);
          snapshotMap[date].assets[id] = value;
        } else if (type.toLowerCase() === 'debt') {
          const id = findDebtId(name, category);
          snapshotMap[date].debts[id] = value;
        }
      }

      const newSnapshots = [...data.snapshots];
      
      Object.entries(snapshotMap).forEach(([date, vals]) => {
         const existingIndex = newSnapshots.findIndex(s => s.date === date);
         const existingAssetVals = existingIndex >= 0 ? newSnapshots[existingIndex].assetValues : {};
         const existingDebtVals = existingIndex >= 0 ? newSnapshots[existingIndex].debtValues : {};
         const existingCurrency = existingIndex >= 0 ? newSnapshots[existingIndex].currency : 'EUR';

         const mergedAssetVals = { ...existingAssetVals, ...vals.assets };
         const mergedDebtVals = { ...existingDebtVals, ...vals.debts };
         
         const totals = calculateSnapshotTotals(mergedAssetVals, mergedDebtVals);
         const snap: Snapshot = {
             date,
             currency: existingCurrency,
             assetValues: mergedAssetVals,
             debtValues: mergedDebtVals,
             ...totals
         };

         if (existingIndex >= 0) {
             newSnapshots[existingIndex] = snap;
         } else {
             newSnapshots.push(snap);
         }
      });

      setData({
        assets: newAssets,
        debts: newDebts,
        snapshots: sortSnapshots(newSnapshots)
      });

      return { success: true, message: `Imported ${Object.keys(snapshotMap).length} snapshots.` };

    } catch (e) {
      return { success: false, message: "Import failed: " + (e as Error).message };
    }
  };

  return (
    <DataContext.Provider value={{
      data, isLoading,
      addAsset, updateAsset, deleteAsset,
      addDebt, updateDebt, deleteDebt,
      saveSnapshot, deleteSnapshot,
      importData, resetData, getPrevMonthValues
    }}>
      {children}
    </DataContext.Provider>
  );
};