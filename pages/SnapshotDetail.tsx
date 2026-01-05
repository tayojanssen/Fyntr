import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/financials';
import { format, parseISO } from 'date-fns';
import { Save, ArrowLeft, Trash2, Calculator, PieChart as PieIcon, FileText } from 'lucide-react';
import { AssetCategory, DebtCategory, AssetItem, DebtItem, Currency } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const CATEGORY_COLORS: Record<string, string> = {
  [AssetCategory.Cash]: '#2dd4bf', 
  [AssetCategory.Investments]: '#3b82f6', 
  [AssetCategory.Crypto]: '#a855f7', 
  [AssetCategory.RealEstate]: '#f59e0b', 
  [AssetCategory.Vehicles]: '#94a3b8', 
  [AssetCategory.Gear]: '#f97316', 
  [AssetCategory.BusinessEquity]: '#ec4899', 
  [AssetCategory.Other]: '#64748b', 
};

export const SnapshotDetail: React.FC = () => {
  const { date } = useParams<{ date: string }>();
  const { data, saveSnapshot, deleteSnapshot, getPrevMonthValues } = useData();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [assetValues, setAssetValues] = useState<Record<string, number>>({});
  const [debtValues, setDebtValues] = useState<Record<string, number>>({});
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [notes, setNotes] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (!date) return;

    const existing = data.snapshots.find(s => s.date === date);
    if (existing) {
      setAssetValues(existing.assetValues);
      setDebtValues(existing.debtValues);
      setCurrency(existing.currency || 'EUR');
      setNotes(existing.notes || '');
    } else {
      const prefill = getPrevMonthValues(date);
      setAssetValues(prefill.assets);
      setDebtValues(prefill.debts);
      setCurrency(prefill.previousCurrency || 'EUR');
      setIsDirty(true);
    }
  }, [date, data.snapshots]);

  const handleSave = () => {
    if (!date) return;
    saveSnapshot({
      date,
      currency,
      assetValues,
      debtValues,
      notes,
      totalAssets: 0,
      totalDebts: 0,
      netWorth: 0
    });
    setIsDirty(false);
    navigate('/snapshots');
  };

  const handleDelete = () => {
    if (!date || !confirm('Delete this snapshot?')) return;
    deleteSnapshot(date);
    navigate('/snapshots');
  };

  const groupedAssets = data.assets.reduce((acc, asset) => {
    if (asset.isActive || (assetValues[asset.id] !== undefined && assetValues[asset.id] !== 0)) {
      acc[asset.categoryId] = acc[asset.categoryId] || [];
      acc[asset.categoryId].push(asset);
    }
    return acc;
  }, {} as Record<string, AssetItem[]>);

  const groupedDebts = data.debts.reduce((acc, debt) => {
    if (debt.isActive || (debtValues[debt.id] !== undefined && debtValues[debt.id] !== 0)) {
      acc[debt.categoryId] = acc[debt.categoryId] || [];
      acc[debt.categoryId].push(debt);
    }
    return acc;
  }, {} as Record<string, DebtItem[]>);

  const currentTotalAssets = (Object.values(assetValues) as number[]).reduce((a, b) => a + (b || 0), 0);
  const currentTotalDebts = (Object.values(debtValues) as number[]).reduce((a, b) => a + (b || 0), 0);
  const currentNetWorth = currentTotalAssets - currentTotalDebts;

  const pieData = Object.keys(groupedAssets).map(cat => {
    const total = groupedAssets[cat].reduce((sum, asset) => sum + (assetValues[asset.id] || 0), 0);
    return { name: cat, value: total };
  }).filter(d => d.value > 0);

  if (!date) return null;

  return (
    <div className="pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 sticky top-0 bg-white/95 dark:bg-slate-950/80 backdrop-blur-md py-4 z-20 gap-4 border-b border-slate-200 dark:border-slate-800 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/snapshots')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white font-display tracking-tight">{format(parseISO(date), 'MMMM yyyy')}</h2>
              <select 
                value={currency} 
                onChange={(e) => {
                  setCurrency(e.target.value as Currency);
                  setIsDirty(true);
                }}
                className="text-xs bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-1 px-2 rounded-lg font-medium outline-none focus:border-cyan-500"
              >
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <p className="text-sm text-cyan-600 dark:text-cyan-400 mt-0.5 font-mono">Net Worth: {formatCurrency(currentNetWorth, currency)}</p>
          </div>
        </div>
        <div className="flex gap-2 self-end md:self-auto">
           <button 
            onClick={handleDelete}
            className="p-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors border border-transparent hover:border-rose-200 dark:hover:border-rose-900/50"
            title="Delete Snapshot"
          >
            <Trash2 size={20} />
          </button>
          <button 
            onClick={handleSave}
            className={`flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-lg font-medium transition-all text-sm md:text-base ${
              isDirty 
                ? 'bg-cyan-600 text-white hover:bg-cyan-500 shadow-md' 
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
            }`}
          >
            <Save size={18} />
            <span className="hidden md:inline">Save Changes</span>
            <span className="md:hidden">Save</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Assets & Debts Inputs */}
        <div className="lg:col-span-2 space-y-8 order-2 lg:order-1">
            
            {/* Monthly Notes */}
            <div className="bg-white dark:bg-slate-850/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <FileText size={14} className="text-slate-500" /> Monthly Notes
              </h3>
              <textarea
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setIsDirty(true);
                }}
                placeholder="Log significant financial events..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm text-slate-900 dark:text-white h-24 outline-none focus:ring-2 focus:ring-cyan-500/30 resize-none placeholder:text-slate-400 dark:placeholder:text-slate-700"
              />
            </div>

            {/* Assets Column */}
            <div>
              <h3 className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-4 flex justify-between items-center px-1">
                <span>Assets</span>
                <span className="font-mono bg-emerald-100 dark:bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-500/20">{formatCurrency(currentTotalAssets, currency)}</span>
              </h3>
              <div className="space-y-4">
                {Object.entries(groupedAssets).map(([cat, assets]: [string, AssetItem[]]) => (
                  <div key={cat} className="bg-white dark:bg-slate-850/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full shadow-sm" style={{backgroundColor: CATEGORY_COLORS[cat]}}></span>
                        {cat}
                    </h4>
                    <div className="space-y-4">
                      {assets.map(asset => (
                        <div key={asset.id} className="flex items-center justify-between group">
                          <div>
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{asset.name}</div>
                            {asset.valuationType === 'depreciating' && (
                                <div className="flex items-center text-[10px] text-slate-400 dark:text-slate-500 gap-1 mt-0.5">
                                    <Calculator size={10} className="text-cyan-500" /> Auto-calculated
                                </div>
                            )}
                          </div>
                          <input 
                            type="number" 
                            value={assetValues[asset.id] === 0 ? '' : (assetValues[asset.id] ?? '')} 
                            onChange={(e) => {
                              setAssetValues({...assetValues, [asset.id]: Number(e.target.value)});
                              setIsDirty(true);
                            }}
                            className="w-32 md:w-36 text-right bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none placeholder:text-slate-300 dark:placeholder:text-slate-800 font-mono"
                            placeholder="0"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Debts Column */}
            <div>
              <h3 className="text-lg font-semibold text-rose-600 dark:text-rose-400 mb-4 flex justify-between items-center px-1">
                <span>Debts</span>
                <span className="font-mono bg-rose-100 dark:bg-rose-500/10 px-3 py-1 rounded-lg border border-rose-200 dark:border-rose-500/20">{formatCurrency(currentTotalDebts, currency)}</span>
              </h3>
              <div className="space-y-4">
                {Object.entries(groupedDebts).map(([cat, debts]: [string, DebtItem[]]) => (
                  <div key={cat} className="bg-white dark:bg-slate-850/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">{cat}</h4>
                    <div className="space-y-4">
                      {debts.map(debt => (
                        <div key={debt.id} className="flex items-center justify-between group">
                          <div className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{debt.name}</div>
                          <input 
                            type="number" 
                            value={debtValues[debt.id] === 0 ? '' : (debtValues[debt.id] ?? '')} 
                            onChange={(e) => {
                              setDebtValues({...debtValues, [debt.id]: Number(e.target.value)});
                              setIsDirty(true);
                            }}
                            className="w-32 md:w-36 text-right bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:ring-1 focus:ring-rose-500 focus:border-rose-500 outline-none placeholder:text-slate-300 dark:placeholder:text-slate-800 font-mono"
                            placeholder="0"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>

        {/* Right Column: Visualization for this snapshot */}
        <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="sticky top-28 space-y-6">
                <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                        <PieIcon size={14} /> Asset Distribution
                    </h3>
                    {pieData.length > 0 ? (
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#64748b'} />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        formatter={(val: number) => formatCurrency(val, currency)} 
                                        contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#fff', borderRadius: '8px', border: theme === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0', color: theme === 'dark' ? '#fff' : '#0f172a' }}
                                        itemStyle={{ color: theme === 'dark' ? '#fff' : '#0f172a' }}
                                    />
                                    <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-500 dark:text-slate-600 text-center py-10">No asset data available</p>
                    )}
                </div>

                <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Snapshot Summary</h3>
                     <div className="space-y-4 mt-4 text-sm">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 dark:text-slate-400">Total Assets</span>
                            <span className="font-mono text-emerald-600 dark:text-emerald-400">{formatCurrency(currentTotalAssets, currency)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 dark:text-slate-400">Total Debts</span>
                            <span className="font-mono text-rose-600 dark:text-rose-400">{formatCurrency(currentTotalDebts, currency)}</span>
                        </div>
                        <div className="border-t border-slate-200 dark:border-slate-800 my-2 pt-4 flex justify-between items-center">
                            <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wide text-xs">Net Worth</span>
                            <span className="font-bold font-mono text-xl text-cyan-600 dark:text-cyan-400">{formatCurrency(currentNetWorth, currency)}</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};