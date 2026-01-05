export type Currency = 'EUR' | 'USD' | 'GBP';

export enum AssetCategory {
  Cash = 'Cash',
  Investments = 'Investments',
  Crypto = 'Crypto',
  BusinessEquity = 'Business Equity',
  Vehicles = 'Vehicles',
  Gear = 'Gear',
  RealEstate = 'Real Estate',
  Other = 'Other',
}

export enum DebtCategory {
  CreditCard = 'Credit Card',
  Loan = 'Loan',
  Mortgage = 'Mortgage',
  PersonalLoan = 'Personal Loan',
  Other = 'Other',
}

export interface AssetItem {
  id: string;
  name: string;
  categoryId: AssetCategory;
  valuationType: 'manual' | 'depreciating';
  currency: Currency;
  isActive: boolean;
  notes?: string;
  // Depreciation fields
  purchasePrice?: number;
  purchaseDate?: string; // YYYY-MM-DD
  usefulLifeMonths?: number;
  salvageValue?: number;
}

export interface DebtItem {
  id: string;
  name: string;
  categoryId: DebtCategory;
  balanceType: 'manual';
  currency: Currency;
  isActive: boolean;
  notes?: string;
}

export interface Snapshot {
  date: string; // YYYY-MM-01
  currency: Currency;
  assetValues: Record<string, number>; // assetId -> value
  debtValues: Record<string, number>; // debtId -> value
  notes?: string; // Explanation for net worth changes
  // Computed (cached) values
  totalAssets: number;
  totalDebts: number;
  netWorth: number;
}

export interface AppData {
  assets: AssetItem[];
  debts: DebtItem[];
  snapshots: Snapshot[];
}

export interface CsvImportRow {
  date: string;
  type: 'asset' | 'debt';
  name: string;
  category: string;
  value: number;
}