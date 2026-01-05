import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/financials';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon, BarChart3, Activity } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, ComposedChart
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { AssetCategory } from '../types';
import { useTheme } from '../context/ThemeContext';

const StatCard: React.FC<{
  title: string;
  value: string;
  trend?: number;
  trendLabel?: string;
  icon: React.ElementType;
  gradient: string;
  iconColorClass: string;
}> = ({ title, value, trend, trendLabel, icon: Icon, gradient, iconColorClass }) => (
  <div className="bg-white dark:bg-slate-850/50 dark:backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg relative overflow-hidden group transition-all duration-300">
    <div className={`absolute top-0 right-0 p-24 bg-gradient-to-br ${gradient} opacity-5 blur-[60px] group-hover:opacity-10 transition-opacity pointer-events-none`} />
    <div className="relative z-10 flex justify-between items-start mb-4">
      <div>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-display">{title}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2 font-display tracking-tight">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl bg-slate-100 dark:bg-white/5 shadow-inner`}>
        <Icon className={iconColorClass} size={20} />
      </div>
    </div>
    {trend !== undefined && (
      <div className="relative z-10 flex flex-wrap items-center text-sm gap-2">
        <div className={`flex items-center px-2 py-0.5 rounded-md ${trend >= 0 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'}`}>
            {trend >= 0 ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
            <span className="font-bold font-mono">
            {Math.abs(trend).toFixed(1)}%
            </span>
        </div>
        <span className="text-slate-500 dark:text-slate-500 text-xs font-medium">{trendLabel}</span>
      </div>
    )}
  </div>
);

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

export const Dashboard: React.FC = () => {
  const { data } = useData();
  const { theme } = useTheme();
  const [activeChart, setActiveChart] = useState<'allocation' | 'networth' | 'debt'>('allocation');

  const snapshots = [...data.snapshots]; 
  const history = [...snapshots].reverse();
  const current = snapshots[0];
  const previous = snapshots[1];
  const currentCurrency = current?.currency || 'EUR';

  const netWorthChange = current && previous && previous.netWorth !== 0
    ? ((current.netWorth - previous.netWorth) / Math.abs(previous.netWorth)) * 100 
    : 0;

  const detailedChartData = history.map(s => {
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

  const presentCategories = Array.from(new Set(
    data.assets.filter(a => a.isActive || history.some(h => (h as any)[a.categoryId] > 0)).map(a => a.categoryId)
  )) as string[];

  // Chart Theme Props
  const chartProps = {
     gridColor: theme === 'dark' ? '#1e293b' : '#e2e8f0',
     textColor: theme === 'dark' ? '#94a3b8' : '#64748b',
     tooltipBg: theme === 'dark' ? '#0f172a' : '#ffffff',
     tooltipBorder: theme === 'dark' ? '#1e293b' : '#e2e8f0',
     tooltipText: theme === 'dark' ? '#fff' : '#0f172a',
  };

  if (!current) {
    return (
      <div className="text-center py-24 bg-white dark:bg-slate-850/30 rounded-3xl border border-slate-200 dark:border-slate-800 border-dashed">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display mb-2">Welcome to Fyntr</h2>
        <p className="text-slate-500 dark:text-slate-400">Initialize your financial database to begin tracking.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">Dashboard</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Financial Overview • {format(parseISO(current.date), 'MMMM yyyy')}</p>
        </div>
        <div className="flex self-start md:self-auto bg-slate-100 dark:bg-slate-900/80 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto max-w-full">
          <button 
            onClick={() => setActiveChart('allocation')}
            className={`whitespace-nowrap px-3 md:px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${activeChart === 'allocation' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'}`}
          >
            <BarChart3 size={14} /> Allocation
          </button>
          <button 
            onClick={() => setActiveChart('networth')}
            className={`whitespace-nowrap px-3 md:px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${activeChart === 'networth' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'}`}
          >
            <Activity size={14} /> Growth
          </button>
          <button 
            onClick={() => setActiveChart('debt')}
            className={`whitespace-nowrap px-3 md:px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${activeChart === 'debt' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'}`}
          >
            <DollarSign size={14} /> Ratios
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <StatCard 
          title="Net Worth" 
          value={formatCurrency(current.netWorth, currentCurrency)} 
          trend={previous ? netWorthChange : 0}
          trendLabel="vs last month"
          icon={TrendingUp}
          gradient="from-blue-600 to-cyan-500"
          iconColorClass="text-blue-600 dark:text-white"
        />
        <StatCard 
          title="Total Assets" 
          value={formatCurrency(current.totalAssets, currentCurrency)} 
          icon={PieIcon}
          gradient="from-emerald-500 to-teal-400"
          iconColorClass="text-emerald-600 dark:text-white"
        />
        <StatCard 
          title="Total Debts" 
          value={formatCurrency(current.totalDebts, currentCurrency)} 
          icon={TrendingDown}
          gradient="from-rose-500 to-pink-500"
          iconColorClass="text-rose-600 dark:text-white"
        />
      </div>

      <div className="bg-white dark:bg-slate-850/50 dark:backdrop-blur-sm p-4 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
        <div className="flex justify-between items-center mb-6 md:mb-8">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white font-display">
            {activeChart === 'allocation' && 'Asset Allocation History'}
            {activeChart === 'networth' && 'Net Worth Trend'}
            {activeChart === 'debt' && 'Assets vs Liabilities'}
            </h3>
        </div>
        
        <div className="h-[300px] md:h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'allocation' ? (
              <AreaChart data={detailedChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  {presentCategories.map(cat => (
                     <linearGradient key={cat} id={`color-${cat}`} x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor={CATEGORY_COLORS[cat] || '#ccc'} stopOpacity={0.4}/>
                       <stop offset="95%" stopColor={CATEGORY_COLORS[cat] || '#ccc'} stopOpacity={0}/>
                     </linearGradient>
                  ))}
                </defs>
                <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} dy={10} />
                <YAxis 
                  stroke={chartProps.textColor} 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} 
                />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartProps.gridColor} />
                <Tooltip 
                  formatter={(val: number) => formatCurrency(val, currentCurrency)}
                  contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: chartProps.tooltipText }}
                  itemStyle={{ color: chartProps.tooltipText }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                {presentCategories.map(cat => (
                  <Area 
                    key={cat}
                    type="monotone" 
                    dataKey={cat} 
                    stackId="1" 
                    stroke={CATEGORY_COLORS[cat] || '#ccc'} 
                    fill={`url(#color-${cat})`} 
                  />
                ))}
              </AreaChart>
            ) : activeChart === 'networth' ? (
               <ComposedChart data={detailedChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorNetWorthMain" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis 
                    stroke={chartProps.textColor} 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} 
                  />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartProps.gridColor} />
                  <Tooltip 
                    formatter={(val: number) => formatCurrency(val, currentCurrency)}
                    contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: chartProps.tooltipText }}
                  />
                  <Area type="monotone" dataKey="NetWorth" stroke="#06b6d4" fill="url(#colorNetWorthMain)" strokeWidth={3} />
               </ComposedChart>
            ) : (
              <BarChart data={detailedChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="displayDate" stroke={chartProps.textColor} fontSize={11} tickLine={false} axisLine={false} dy={10} />
                <YAxis 
                  stroke={chartProps.textColor} 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} 
                />
                <Tooltip 
                  formatter={(val: number) => formatCurrency(val, currentCurrency)}
                  cursor={{fill: chartProps.gridColor}}
                  contentStyle={{ backgroundColor: chartProps.tooltipBg, borderRadius: '12px', border: `1px solid ${chartProps.tooltipBorder}`, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', color: chartProps.tooltipText }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="TotalAssets" name="Assets" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="TotalDebts" name="Debts" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};