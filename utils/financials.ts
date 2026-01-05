import { AssetItem, Snapshot } from '../types';
import { differenceInMonths, parseISO, isBefore, startOfMonth } from 'date-fns';

export const formatCurrency = (amount: number, currency: string = 'EUR'): string => {
  return new Intl.NumberFormat('en-DE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateDepreciation = (asset: AssetItem, snapshotDateStr: string): number => {
  // 1. Validation: If missing necessary fields, return purchase price (or 0 if price missing).
  if (asset.valuationType !== 'depreciating' || !asset.purchasePrice || !asset.purchaseDate) {
    return asset.purchasePrice || 0;
  }

  // 2. Edge Case: If useful life is 0 (or undefined), treat as manual/fixed value.
  // We return the purchase price without applying depreciation.
  if (!asset.usefulLifeMonths || asset.usefulLifeMonths === 0) {
    return asset.purchasePrice;
  }

  const snapshotDate = parseISO(snapshotDateStr);
  const purchaseDate = parseISO(asset.purchaseDate);

  // 3. Policy: If snapshot date is strictly before the start of the purchase month, 
  // the asset is not yet owned. Return 0.
  if (isBefore(snapshotDate, startOfMonth(purchaseDate))) {
    return 0;
  }

  const monthsElapsed = differenceInMonths(snapshotDate, purchaseDate);
  
  // Safety check: if monthsElapsed is somehow negative (should be caught by isBefore), return 0.
  if (monthsElapsed < 0) return 0;

  const salvage = asset.salvageValue || 0;
  
  // 4. Straight-line depreciation formula
  const depPerMonth = (asset.purchasePrice - salvage) / asset.usefulLifeMonths;
  const currentValue = asset.purchasePrice - (monthsElapsed * depPerMonth);

  // 5. Value floor: Do not depreciate below salvage value.
  return Math.max(salvage, Math.round(currentValue));
};

export const calculateSnapshotTotals = (
  assetValues: Record<string, number>,
  debtValues: Record<string, number>
): { totalAssets: number; totalDebts: number; netWorth: number } => {
  const totalAssets = Object.values(assetValues).reduce((sum, val) => sum + val, 0);
  const totalDebts = Object.values(debtValues).reduce((sum, val) => sum + val, 0);
  return {
    totalAssets,
    totalDebts,
    netWorth: totalAssets - totalDebts,
  };
};