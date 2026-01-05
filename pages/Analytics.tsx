import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/financials';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, ComposedChart, Line
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { AssetCategory } from '../types';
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

export const Analytics: React.FC = () => {
  const { data } = useData();
  const { theme } = useTheme();

  const chartData = useMemo(() => {
    const sorted = [...data.snapshots].reverse();
    return sorted.map(s => {
      const categoryTotals: Record<string, number> = {};
      Object.entries(s.assetValues).forEach(([assetId, value]) => {
        const asset = data.assets.find(a => a.id === assetId);
        if (asset) {
          categoryTotals[asset.categoryId] = (categoryTotals[asset.categoryId] || 0) + (value as number);
        }
      });

      return {
        date: s.date,
        displayDate: format(parseISO(s.date), 'MMM yy'),
        NetWorth: s.netWorth,
        TotalAssets: s.totalAssets,
        TotalDebts: s.totalDebts,
        currency: s.currency || 'EUR',
        ...categoryTotals
      };
    });
  }, [data.snapshots, data.assets]);

  const presentCategories = useMemo(() => {
    return Array.from(new Set(
      data.assets.filter(a => a.isActive || data.snapshots.some(s => s.assetValues[a.id] > 0)).map(a => a.categoryId)
    )) as string[];
  }, [data.assets, data.snapshots]);

  const currentCurrency = data.snapshots[0]?.currency || 'EUR';

  // Chart Theme Props
  const chartProps = {
     gridColor: theme === 'dark' ? '#1e293b' : '#e2e8f0',
     textColor: theme === 'dark' ? '#94a3b8' : '#64748b',
     tooltipBg: theme === 'dark' ? '#0f172a' : '#ffffff',
     tooltipBorder: theme === 'dark' ? '#1e293b' : '#e2e8f0',
     tooltipText: theme === 'dark' ? '#fff' : '#0f172a',
  };

  if (chartData.length === 0) {
     return (
        <div className="text-center py-24 bg-white dark:bg-slate-850/30 rounded-3xl border border-slate-200 dark:border-slate-800 border-dashed">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">No Data Available</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Add snapshots to view analytics.</p>
        </div>
     );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">Analytics & Trends</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Deep dive into your financial history</p>
      </div>

      {/* 1. Net Worth Growth (Main) */}
      <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg dark:backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white font-display mb-6">Net Worth Growth</h3>
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} minTickGap={30} dy={10} />
                    <YAxis 
                        stroke={chartProps.textColor} 
                        fontSize={11} 
                        tickLine={false} 
                        axisLine={false} 
                        dx={-10}
                        tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} 
                    />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartProps.gridColor} />
                    <Tooltip 
                        formatter={(val: number) => formatCurrency(val, currentCurrency)}
                        contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, color: chartProps.tooltipText }}
                    />
                    <Area type="monotone" dataKey="NetWorth" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorNetWorth)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Asset Allocation Over Time (Stacked) */}
      <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg dark:backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white font-display mb-6">Asset Allocation History</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  {presentCategories.map(cat => (
                     <linearGradient key={cat} id={`analytics-color-${cat}`} x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor={CATEGORY_COLORS[cat] || '#ccc'} stopOpacity={0.6}/>
                       <stop offset="95%" stopColor={CATEGORY_COLORS[cat] || '#ccc'} stopOpacity={0.1}/>
                     </linearGradient>
                  ))}
                </defs>
                <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} minTickGap={30} dy={10} />
                <YAxis 
                  stroke={chartProps.textColor} 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10}
                  tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} 
                />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartProps.gridColor} />
                <Tooltip 
                  formatter={(val: number) => formatCurrency(val, currentCurrency)}
                  contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, color: chartProps.tooltipText }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                {presentCategories.map(cat => (
                  <Area 
                    key={cat}
                    type="monotone" 
                    dataKey={cat} 
                    stackId="1" 
                    stroke={CATEGORY_COLORS[cat] || '#ccc'} 
                    fill={`url(#analytics-color-${cat})`} 
                  />
                ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
          {/* 3. Assets vs Debts Bar Chart */}
          <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg dark:backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white font-display mb-6">Assets vs Liabilities</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} minTickGap={40} dy={10} />
                        <YAxis hide />
                        <Tooltip 
                            formatter={(val: number) => formatCurrency(val, currentCurrency)}
                            cursor={{fill: chartProps.gridColor}}
                            contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, color: chartProps.tooltipText }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '10px' }} />
                        <Bar dataKey="TotalAssets" name="Total Assets" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12} />
                        <Bar dataKey="TotalDebts" name="Total Debts" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={12} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
          
           {/* 4. Debt Reduction Trend */}
           <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg dark:backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white font-display mb-6">Debt Trend</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                             <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} minTickGap={40} dy={10} />
                        <YAxis hide />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartProps.gridColor} />
                        <Tooltip 
                            formatter={(val: number) => formatCurrency(val, currentCurrency)}
                            contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, color: chartProps.tooltipText }}
                        />
                        <Area type="monotone" dataKey="TotalDebts" name="Total Debt" stroke="#f43f5e" strokeWidth={2} fill="url(#colorDebt)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
          </div>
      </div>
    </div>
  );
};