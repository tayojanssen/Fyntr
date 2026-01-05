import { AssetCategory, DebtCategory } from './types';

export const ASSET_CATEGORIES = Object.values(AssetCategory);
export const DEBT_CATEGORIES = Object.values(DebtCategory);

export const APP_STORAGE_KEY = 'networth_navigator_data_v7';
export const AUTH_STORAGE_KEY = 'networth_navigator_auth';

// Specific ID to link seed data to the specific user
export const SEED_USER_ID = 'user_tayo_main_v1';

// Modern Fintech Palette
export const COLORS = {
  primary: '#0f172a', 
  accent: '#06b6d4', // Cyan 500
  success: '#10b981', // Emerald 500
  danger: '#f43f5e', // Rose 500
  warning: '#f59e0b', // Amber 500
  textSecondary: '#94a3b8', // Slate 400
};

export const SEED_DATA = {
  assets: [
    // --- Current Active Assets ---
    { id: 'cash_holding', name: 'Holding Account', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cash_prive', name: 'Private Account', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cash_wise', name: 'Wise/Revolut', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cash_contant', name: 'Cash Private', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: true },
    
    { id: 'inv_degiro', name: 'Shares DEGIRO', categoryId: AssetCategory.Investments, valuationType: 'manual', currency: 'EUR', isActive: true },
    
    { id: 'gear_r3', name: 'Canon R3 + Lenses', categoryId: AssetCategory.Gear, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'gear_rf70200', name: 'Canon RF 70-200', categoryId: AssetCategory.Gear, valuationType: 'manual', currency: 'EUR', isActive: true },
    
    { id: 'cry_metamask', name: 'Metamask', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cry_revolut', name: 'Revolut Crypto', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cry_crypto_com', name: 'Crypto.com', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: true },
    { id: 'cry_mined', name: 'Mined BTC', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: true },

    // --- Inactive / Historical Assets ---
    { id: 'cash_happhapp', name: 'Happhapp Account', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cash_vastgoed', name: 'Real Estate Pot', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cash_tojanssen', name: 'TO Janssen Holding', categoryId: AssetCategory.Cash, valuationType: 'manual', currency: 'EUR', isActive: false },
    
    { id: 'inv_robeco', name: 'Shares Robeco', categoryId: AssetCategory.Investments, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'inv_flatex', name: 'Shares Flatex', categoryId: AssetCategory.Investments, valuationType: 'manual', currency: 'EUR', isActive: false },
    
    { id: 'cry_portfolio', name: 'General Crypto Portfolio', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cry_binance', name: 'Binance', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cry_coinbase', name: 'Coinbase', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cry_kucoin', name: 'Kucoin', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cry_bitmex', name: 'BitMEX', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    { id: 'cry_crp', name: 'CRP Investment', categoryId: AssetCategory.Crypto, valuationType: 'manual', currency: 'EUR', isActive: false },
    
    { id: 'veh_auto', name: 'Car (Daily Value)', categoryId: AssetCategory.Vehicles, valuationType: 'manual', currency: 'EUR', isActive: false },
  ],
  debts: [
    { id: 'd_studie', name: 'Student Loan', categoryId: DebtCategory.Loan, balanceType: 'manual', currency: 'EUR', isActive: true },
    { id: 'd_mama', name: 'Loan Mom', categoryId: DebtCategory.PersonalLoan, balanceType: 'manual', currency: 'EUR', isActive: false },
  ],
  snapshots: [
    // 2019
    {
      date: '2019-10-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 875, 'cash_vastgoed': 2250, 'cash_tojanssen': 362, 'cash_prive': 2330, 'cash_contant': 100, 'inv_robeco': 11940, 'cry_binance': 815, 'veh_auto': 500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 19172, totalDebts: 34644.30, netWorth: -15472.30
    },
    {
      date: '2019-11-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 510.30, 'cash_vastgoed': 2270, 'cash_holding': 359.75, 'cash_prive': 1805.31, 'cash_contant': 100, 'inv_robeco': 12619.70, 'cry_portfolio': 1017.72, 'veh_auto': 500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 19182.78, totalDebts: 34644.30, netWorth: -15461.52
    },
    {
      date: '2019-12-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 1067, 'cash_vastgoed': 2890.64, 'cash_holding': 975, 'cash_prive': 790.18, 'cash_contant': 100, 'inv_robeco': 13470.47, 'cry_portfolio': 828.98, 'veh_auto': 500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 20622.27, totalDebts: 34644.30, netWorth: -14022.03
    },
    // 2020
    {
      date: '2020-01-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 1117.65, 'cash_vastgoed': 3496.02, 'cash_holding': 1330.31, 'cash_prive': 422.94, 'cash_contant': 100, 'inv_robeco': 14298.72, 'cry_portfolio': 897.18, 'veh_auto': 500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 22162.82, totalDebts: 34644.30, netWorth: -12481.48
    },
    {
      date: '2020-02-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 1170.37, 'cash_holding': 1656.93, 'cash_prive': 1580.86, 'cash_contant': 150, 'inv_robeco': 14761.51, 'cry_portfolio': 1248.50, 'veh_auto': 500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 21068.17, totalDebts: 34644.30, netWorth: -13576.13
    },
    {
      date: '2020-03-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 850, 'cash_holding': 1979.19, 'cash_prive': 3231.53, 'inv_robeco': 14433.71, 'cry_portfolio': 1306.04, 'veh_auto': 500 },
      debtValues: { 'd_mama': 4000, 'd_studie': 34644.30 }, totalAssets: 22300.47, totalDebts: 38644.30, netWorth: -16343.83
    },
    {
      date: '2020-04-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 600, 'cash_holding': 2029, 'cash_prive': 1316, 'inv_robeco': 12957, 'cry_portfolio': 963, 'veh_auto': 300 },
      debtValues: { 'd_mama': 3550, 'd_studie': 34644.30 }, totalAssets: 18165, totalDebts: 38194.30, netWorth: -20029.30
    },
    {
      date: '2020-05-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 600, 'cash_holding': 2072, 'cash_prive': 1035, 'cash_contant': 20, 'inv_robeco': 14975, 'cry_portfolio': 1676, 'veh_auto': 200 },
      debtValues: { 'd_mama': 3150, 'd_studie': 34644.30 }, totalAssets: 20578, totalDebts: 37794.30, netWorth: -17216.30
    },
    {
      date: '2020-06-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 350, 'cash_holding': 1800, 'cash_prive': 1100, 'cash_contant': 20, 'inv_robeco': 15930, 'cry_portfolio': 2000, 'veh_auto': 200 },
      debtValues: { 'd_mama': 1750, 'd_studie': 34644.30 }, totalAssets: 21400, totalDebts: 36394.30, netWorth: -14994.30
    },
    {
      date: '2020-07-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 180, 'cash_holding': 400, 'cash_prive': 300, 'cash_contant': 100, 'inv_robeco': 16800, 'cry_portfolio': 1946 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 19726, totalDebts: 34644.30, netWorth: -14918.30
    },
    {
      date: '2020-08-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 110, 'cash_holding': 400, 'cash_prive': 400, 'cash_contant': 60, 'inv_robeco': 17300, 'cry_portfolio': 3350 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 21620, totalDebts: 34644.30, netWorth: -13024.30
    },
    {
      date: '2020-09-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 125, 'cash_holding': 350, 'cash_prive': 500, 'inv_robeco': 18400, 'cry_portfolio': 3600 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 22975, totalDebts: 34644.30, netWorth: -11669.30
    },
    {
      date: '2020-10-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 350, 'cash_holding': 500, 'cash_prive': 1500, 'inv_robeco': 18750, 'cry_portfolio': 3250 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 24350, totalDebts: 34644.30, netWorth: -10294.30
    },
    {
      date: '2020-11-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 350, 'cash_holding': 500, 'cash_prive': 1400, 'inv_robeco': 19070, 'cry_portfolio': 3600 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 24920, totalDebts: 34644.30, netWorth: -9724.30
    },
    {
      date: '2020-12-01', currency: 'EUR',
      assetValues: { 'cash_happhapp': 200, 'cash_holding': 600, 'cash_prive': 750, 'inv_robeco': 21200, 'cry_portfolio': 4500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 27250, totalDebts: 34644.30, netWorth: -7394.30
    },
    // 2021
    {
      date: '2021-01-01', currency: 'EUR',
      assetValues: { 'cash_holding': 400, 'cash_prive': 1100, 'inv_robeco': 22250, 'cry_portfolio': 4920 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 28670, totalDebts: 34644.30, netWorth: -5974.30
    },
    {
      date: '2021-03-01', currency: 'EUR',
      assetValues: { 'cash_holding': 435, 'cash_prive': 2200, 'inv_robeco': 23250, 'cry_portfolio': 6800 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 32685, totalDebts: 34644.30, netWorth: -1959.30
    },
    {
      date: '2021-04-01', currency: 'EUR',
      assetValues: { 'cash_holding': 435, 'cash_prive': 2850, 'inv_robeco': 23800, 'cry_portfolio': 8360 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 35445, totalDebts: 34644.30, netWorth: 800.70
    },
    {
      date: '2021-05-01', currency: 'EUR',
      assetValues: { 'cash_holding': 800, 'cash_prive': 3200, 'cash_contant': 100, 'inv_robeco': 24865, 'cry_portfolio': 8640 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 37605, totalDebts: 34644.30, netWorth: 2960.70
    },
    {
      date: '2021-06-01', currency: 'EUR',
      assetValues: { 'cash_holding': 700, 'cash_prive': 2800, 'inv_robeco': 25500, 'cry_portfolio': 9000 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 38000, totalDebts: 34644.30, netWorth: 3355.70
    },
    {
      date: '2021-07-01', currency: 'EUR',
      assetValues: { 'cash_holding': 300, 'cash_prive': 2700, 'inv_robeco': 26400, 'cry_portfolio': 5900 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 35300, totalDebts: 34644.30, netWorth: 655.70
    },
    {
      date: '2021-08-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1300, 'cash_prive': 4150, 'inv_robeco': 26800, 'cry_portfolio': 6400 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 38650, totalDebts: 34644.30, netWorth: 4005.70
    },
    {
      date: '2021-09-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1400, 'cash_prive': 3400, 'inv_robeco': 27500, 'cry_binance': 7000, 'cry_crp': 25640 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 64940, totalDebts: 34644.30, netWorth: 30295.70
    },
    {
      date: '2021-10-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1250, 'cash_prive': 3000, 'inv_flatex': 27000, 'cry_binance': 7800, 'cry_crp': 38500 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 77550, totalDebts: 34644.30, netWorth: 42905.70
    },
    {
      date: '2021-11-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1250, 'cash_prive': 3300, 'inv_flatex': 29000, 'cry_binance': 8250, 'cry_crp': 20440 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 62240, totalDebts: 34644.30, netWorth: 27595.70
    },
    {
      date: '2021-12-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1000, 'cash_prive': 3500, 'inv_flatex': 24000, 'cry_binance': 3200, 'cry_crp': 10100, 'cry_bitmex': 3824.82 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 45624.82, totalDebts: 34644.30, netWorth: 10980.52
    },
    // 2022
    {
      date: '2022-01-01', currency: 'EUR',
      assetValues: { 'cash_holding': 600, 'cash_prive': 7640, 'inv_flatex': 18650, 'cry_binance': 3000, 'cry_coinbase': 1200, 'cry_crp': 6600, 'cry_bitmex': 2664 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 40354, totalDebts: 34644.30, netWorth: 5709.70
    },
    {
      date: '2022-02-01', currency: 'EUR',
      assetValues: { 'cash_holding': 200, 'cash_prive': 7310, 'inv_flatex': 18270, 'cry_binance': 1940, 'cry_coinbase': 1964, 'cry_crp': 5575, 'cry_bitmex': 2300, 'cry_kucoin': 180 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 37739, totalDebts: 34644.30, netWorth: 3094.70
    },
    {
      date: '2022-03-01', currency: 'EUR',
      assetValues: { 'cash_holding': 2350, 'cash_prive': 5150, 'inv_flatex': 17800, 'cry_binance': 1820, 'cry_coinbase': 2150, 'cry_crp': 5040, 'cry_bitmex': 2620, 'cry_kucoin': 400 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 37330, totalDebts: 34644.30, netWorth: 2685.70
    },
    {
      date: '2022-04-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1500, 'cash_prive': 4150, 'inv_flatex': 18350, 'cry_binance': 1050, 'cry_coinbase': 2750, 'cry_crp': 5420, 'cry_bitmex': 3092, 'cry_kucoin': 360, 'cry_mined': 106 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 36778, totalDebts: 34644.30, netWorth: 2133.70
    },
    {
      date: '2022-05-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1250, 'cash_prive': 5850, 'inv_flatex': 17725, 'cry_binance': 1330, 'cry_coinbase': 2300, 'cry_crp': 3000, 'cry_bitmex': 2370, 'cry_kucoin': 191, 'cry_mined': 90 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 34106, totalDebts: 34644.30, netWorth: -538.30
    },
    {
      date: '2022-06-01', currency: 'EUR',
      assetValues: { 'cash_holding': 2550, 'cash_prive': 6150, 'inv_flatex': 17300, 'cry_coinbase': 100, 'cry_crp': 1150, 'cry_bitmex': 1570, 'cry_mined': 60 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 28880, totalDebts: 34644.30, netWorth: -5764.30
    },
    {
      date: '2022-07-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1800, 'cash_prive': 5500, 'inv_flatex': 16350, 'cry_coinbase': 4000, 'cry_crp': 1150, 'cry_bitmex': 600, 'cry_mined': 100 },
      debtValues: { 'd_studie': 34644.30 }, totalAssets: 29500, totalDebts: 34644.30, netWorth: -5144.30
    },
    {
      date: '2022-08-01', currency: 'EUR',
      assetValues: { 'cash_holding': 800, 'cash_prive': 17500, 'cry_coinbase': 325, 'cry_crp': 1150, 'cry_bitmex': 1200, 'cry_mined': 100 },
      debtValues: { 'd_studie': 34244.30 }, totalAssets: 21075, totalDebts: 34244.30, netWorth: -13169.30
    },
    {
      date: '2022-09-01', currency: 'EUR',
      assetValues: { 'cash_holding': 450, 'cash_prive': 12000, 'cash_contant': 50, 'cry_crp': 1200, 'cry_bitmex': 1035, 'cry_mined': 100 },
      debtValues: { 'd_studie': 34244.30 }, totalAssets: 14835, totalDebts: 34244.30, netWorth: -19409.30
    },
    {
      date: '2022-10-01', currency: 'EUR',
      assetValues: { 'cash_holding': 877, 'cash_prive': 14000, 'cash_contant': 450, 'cry_crp': 1200, 'cry_bitmex': 1035, 'cry_mined': 100 },
      debtValues: { 'd_studie': 34244.30 }, totalAssets: 17662, totalDebts: 34244.30, netWorth: -16582.30
    },
    {
      date: '2022-11-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1400, 'cash_prive': 18500, 'cash_contant': 4870, 'cry_crp': 850, 'cry_bitmex': 1250, 'cry_mined': 100, 'cry_metamask': 1670 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 28640, totalDebts: 23681, netWorth: 4959
    },
    {
      date: '2022-12-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1765, 'cash_prive': 26000, 'cash_contant': 2100, 'cry_crp': 850, 'cry_bitmex': 1250, 'cry_mined': 100, 'cry_metamask': 7000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 39065, totalDebts: 23681, netWorth: 15384
    },
    // 2023
    {
      date: '2023-01-01', currency: 'EUR',
      assetValues: { 'cash_holding': 250, 'cash_prive': 27000, 'cash_contant': 1600, 'cry_crp': 850, 'cry_bitmex': 1250, 'cry_mined': 100, 'cry_metamask': 7000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 38050, totalDebts: 23681, netWorth: 14369
    },
    {
      date: '2023-02-01', currency: 'EUR',
      assetValues: { 'cash_holding': 2585, 'cash_prive': 31400, 'cash_contant': 900, 'cry_crp': 850, 'cry_bitmex': 1250, 'cry_mined': 100, 'cry_metamask': 6500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 43585, totalDebts: 23681, netWorth: 19904
    },
    {
      date: '2023-03-01', currency: 'EUR',
      assetValues: { 'cash_holding': 900, 'cash_prive': 31400, 'cash_contant': 120, 'cry_crp': 850, 'cry_bitmex': 1250, 'cry_mined': 100, 'cry_metamask': 6000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 40620, totalDebts: 23681, netWorth: 16939
    },
    {
      date: '2023-04-01', currency: 'EUR',
      assetValues: { 'cash_holding': 2500, 'cash_prive': 36750, 'cash_contant': 280, 'cry_crp': 500, 'cry_bitmex': 2250, 'cry_mined': 100, 'cry_metamask': 4000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 46380, totalDebts: 23681, netWorth: 22699
    },
    {
      date: '2023-05-01', currency: 'EUR',
      assetValues: { 'cash_holding': 125, 'cash_prive': 39000, 'cash_contant': 250, 'cry_crp': 500, 'cry_bitmex': 2250, 'cry_mined': 100, 'cry_metamask': 4000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 46225, totalDebts: 23681, netWorth: 22544
    },
    {
      date: '2023-06-01', currency: 'EUR',
      assetValues: { 'cash_holding': 800, 'cash_prive': 39400, 'cash_contant': 150, 'cry_crp': 500, 'cry_bitmex': 2250, 'cry_mined': 100, 'cry_metamask': 2000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 45200, totalDebts: 23681, netWorth: 21519
    },
    {
      date: '2023-07-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1780, 'cash_prive': 34800, 'cash_contant': 600, 'cry_crp': 250, 'cry_bitmex': 2250, 'cry_mined': 100, 'gear_r3': 8000, 'cry_metamask': 1200 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 48980, totalDebts: 23681, netWorth: 25299
    },
    {
      date: '2023-08-01', currency: 'EUR',
      assetValues: { 'cash_prive': 34400, 'cash_contant': 150, 'inv_degiro': 215, 'cry_crp': 250, 'cry_bitmex': 2250, 'cry_mined': 100, 'gear_r3': 7864.48, 'cry_metamask': 1000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 46229.48, totalDebts: 23681, netWorth: 22548.48
    },
    {
      date: '2023-09-01', currency: 'EUR',
      assetValues: { 'cash_prive': 35600, 'inv_degiro': 428, 'cry_bitmex': 2250, 'cry_mined': 100, 'gear_r3': 7728.96, 'cry_metamask': 1000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 47106.96, totalDebts: 23681, netWorth: 23425.96
    },
    {
      date: '2023-10-01', currency: 'EUR',
      assetValues: { 'cash_prive': 41300, 'inv_degiro': 624, 'cry_bitmex': 2250, 'cry_mined': 100, 'gear_r3': 7597.81, 'cry_metamask': 1000 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 52871.81, totalDebts: 23681, netWorth: 29190.81
    },
    {
      date: '2023-11-01', currency: 'EUR',
      assetValues: { 'cash_holding': 12877, 'cash_prive': 42500, 'cash_contant': 500, 'inv_degiro': 1200, 'cry_bitmex': 4500, 'cry_mined': 200, 'gear_r3': 7060.11, 'cry_metamask': 2400 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 71237.11, totalDebts: 23681, netWorth: 47556.11
    },
    {
      date: '2023-12-01', currency: 'EUR',
      assetValues: { 'cash_holding': 12500, 'cash_prive': 45000, 'cash_contant': 500, 'inv_degiro': 1300, 'cry_bitmex': 2250, 'cry_mined': 100, 'gear_r3': 7331.15 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 68981.15, totalDebts: 23681, netWorth: 45300.15
    },
    // 2024
    {
      date: '2024-01-01', currency: 'EUR',
      assetValues: { 'cash_holding': 8750, 'cash_prive': 43400, 'cash_contant': 50, 'inv_degiro': 1820, 'cry_bitmex': 4500, 'cry_mined': 200, 'gear_r3': 7195.63, 'cry_metamask': 2400 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 68315.63, totalDebts: 23681, netWorth: 44634.63
    },
    {
      date: '2024-02-01', currency: 'EUR',
      assetValues: { 'cash_holding': 12200, 'cash_prive': 43900, 'cash_wise': 300, 'cash_contant': 125, 'inv_degiro': 1880, 'cry_bitmex': 4500, 'cry_mined': 200, 'gear_r3': 6666.67, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 72271.67, totalDebts: 23681, netWorth: 48590.67
    },
    {
      date: '2024-03-01', currency: 'EUR',
      assetValues: { 'cash_holding': 9000, 'cash_prive': 47700, 'cash_wise': 450, 'cash_contant': 125, 'inv_degiro': 2193, 'cry_bitmex': 9200, 'cry_mined': 200, 'gear_r3': 6933.33, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 78301.33, totalDebts: 23681, netWorth: 54620.33
    },
    {
      date: '2024-04-01', currency: 'EUR',
      assetValues: { 'cash_holding': 9000, 'cash_prive': 46700, 'cash_wise': 300, 'cash_contant': 125, 'inv_degiro': 2500, 'cry_bitmex': 4500, 'cry_mined': 200, 'gear_r3': 6797.81, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 72622.81, totalDebts: 23681, netWorth: 48941.81
    },
    {
      date: '2024-05-01', currency: 'EUR',
      assetValues: { 'cash_holding': 9000, 'cash_prive': 46700, 'cash_wise': 300, 'cash_contant': 125, 'inv_degiro': 2500, 'cry_bitmex': 4500, 'cry_mined': 200, 'gear_r3': 6666.67, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 72491.67, totalDebts: 23681, netWorth: 48810.67
    },
    {
      date: '2024-06-01', currency: 'EUR',
      assetValues: { 'cash_holding': 8000, 'cash_prive': 52500, 'cash_wise': 300, 'cash_contant': 125, 'inv_degiro': 3250, 'cry_mined': 200, 'gear_r3': 6531.15, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 73406.15, totalDebts: 23681, netWorth: 49725.15
    },
    {
      date: '2024-07-01', currency: 'EUR',
      assetValues: { 'cash_holding': 3300, 'cash_prive': 51500, 'cash_wise': 3800, 'cash_contant': 125, 'inv_degiro': 3333, 'cry_mined': 200, 'gear_r3': 6400, 'gear_rf70200': 3000, 'cry_metamask': 2500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 74158, totalDebts: 23681, netWorth: 50477
    },
    {
      date: '2024-08-01', currency: 'EUR',
      assetValues: { 'cash_holding': 300, 'cash_prive': 51500, 'cash_wise': 2500, 'cash_contant': 125, 'inv_degiro': 3600, 'cry_mined': 200, 'gear_r3': 6264.48, 'gear_rf70200': 2949.18, 'cry_metamask': 500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 67938.66, totalDebts: 23681, netWorth: 44257.66
    },
    {
      date: '2024-09-01', currency: 'EUR',
      assetValues: { 'cash_holding': 800, 'cash_prive': 50500, 'cash_wise': 800, 'inv_degiro': 4000, 'cry_mined': 200, 'gear_r3': 6128.96, 'gear_rf70200': 2898.36, 'cry_metamask': 500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 65827.32, totalDebts: 23681, netWorth: 42146.32
    },
    {
      date: '2024-10-01', currency: 'EUR',
      assetValues: { 'cash_holding': 600, 'cash_prive': 50000, 'cash_wise': 30, 'inv_degiro': 4400, 'cry_mined': 200, 'gear_r3': 5997.81, 'gear_rf70200': 2849.18, 'cry_metamask': 500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 64576.99, totalDebts: 23681, netWorth: 40895.99
    },
    {
      date: '2024-11-01', currency: 'EUR',
      assetValues: { 'cash_holding': 1720, 'cash_prive': 47350, 'cash_wise': 200, 'inv_degiro': 4670, 'gear_r3': 5862.30, 'gear_rf70200': 2798.36, 'cry_metamask': 500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 63100.66, totalDebts: 23681, netWorth: 39419.66
    },
    {
      date: '2024-12-01', currency: 'EUR',
      assetValues: { 'cash_holding': 560, 'cash_prive': 43600, 'cash_wise': 100, 'inv_degiro': 5350, 'gear_r3': 5731.15, 'gear_rf70200': 2749.18, 'cry_metamask': 500 },
      debtValues: { 'd_studie': 23681 }, totalAssets: 58590.33, totalDebts: 23681, netWorth: 34909.33
    },
    // 2025
    {
      date: '2025-03-01', currency: 'EUR',
      assetValues: { 'cash_holding': 20542.00, 'cash_prive': 24481.00, 'cash_wise': 1150.00, 'cash_contant': 60.00, 'inv_degiro': 6228.00, 'gear_r3': 5337.70, 'gear_rf70200': 2601.64, 'cry_crypto_com': 1254.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 62154.34, totalDebts: 23681.00, netWorth: 38473.34
    },
    {
      date: '2025-04-01', currency: 'EUR',
      assetValues: { 'cash_holding': 19674.16, 'cash_prive': 21250.00, 'cash_wise': 900.00, 'cash_contant': 20.00, 'inv_degiro': 6075.00, 'gear_r3': 5202.19, 'gear_rf70200': 2550.82, 'cry_revolut': 1223.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 57395.17, totalDebts: 23681.00, netWorth: 33714.17
    },
    {
      date: '2025-05-01', currency: 'EUR',
      assetValues: { 'cash_holding': 19562.00, 'cash_prive': 12900.00, 'cash_wise': 344.00, 'inv_degiro': 5990.00, 'gear_r3': 5071.04, 'gear_rf70200': 2501.64, 'cry_revolut': 1635.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 48503.68, totalDebts: 23681.00, netWorth: 24822.68
    },
    {
      date: '2025-06-01', currency: 'EUR',
      assetValues: { 'cash_holding': 18262.00, 'cash_prive': 11400.00, 'inv_degiro': 6330.00, 'gear_r3': 4935.52, 'gear_rf70200': 2450.82, 'cry_revolut': 1836.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 45714.34, totalDebts: 23681.00, netWorth: 22033.34
    },
    {
      date: '2025-07-01', currency: 'EUR',
      assetValues: { 'cash_holding': 13658.00, 'cash_prive': 10000.00, 'inv_degiro': 6650.00, 'gear_r3': 4804.37, 'gear_rf70200': 2401.64, 'cry_revolut': 1836.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 39850.01, totalDebts: 23681.00, netWorth: 16169.01
    },
    {
      date: '2025-08-01', currency: 'EUR',
      assetValues: { 'cash_holding': 9033.00, 'cash_prive': 10000.00, 'cash_wise': 500.00, 'inv_degiro': 6990.00, 'gear_r3': 4668.85, 'gear_rf70200': 2350.82, 'cry_revolut': 2100.00, 'cry_metamask': 500.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 36142.67, totalDebts: 23681.00, netWorth: 12461.67
    },
    {
      date: '2025-09-01', currency: 'EUR',
      assetValues: { 'cash_holding': 9500.00, 'cash_prive': 9000.00, 'cash_wise': 150.00, 'inv_degiro': 6990.00, 'gear_r3': 4533.33, 'gear_rf70200': 2300.00, 'cry_revolut': 1750.00, 'cry_metamask': 250.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 34473.33, totalDebts: 23681.00, netWorth: 10792.33
    },
    {
      date: '2025-10-01', currency: 'EUR',
      assetValues: { 'cash_holding': 6830.00, 'cash_prive': 7500.00, 'cash_wise': 450.00, 'inv_degiro': 7170.00, 'gear_r3': 4402.19, 'gear_rf70200': 2250.82, 'cry_revolut': 1750.00, 'cry_metamask': 200.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 30553.01, totalDebts: 23681.00, netWorth: 6872.01
    },
    {
      date: '2025-11-01', currency: 'EUR',
      assetValues: { 'cash_holding': 6100.00, 'cash_prive': 4500.00, 'cash_wise': 300.00, 'inv_degiro': 7483.00, 'gear_r3': 4266.67, 'gear_rf70200': 2200.00, 'cry_revolut': 2140.00, 'cry_metamask': 200.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 27189.67, totalDebts: 23681.00, netWorth: 3508.67
    },
    {
      date: '2025-12-01', currency: 'EUR',
      assetValues: { 'cash_holding': 5000.00, 'cash_prive': 4000.00, 'cash_wise': 120.00, 'inv_degiro': 7422.00, 'gear_r3': 4135.52, 'gear_rf70200': 2150.82, 'cry_revolut': 1640.00, 'cry_metamask': 150.00 },
      debtValues: { 'd_studie': 23681.00 }, totalAssets: 24618.34, totalDebts: 23681.00, netWorth: 937.34
    }
  ]
};