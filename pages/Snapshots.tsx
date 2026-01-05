import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/financials';
import { Link, useNavigate } from 'react-router-dom';
import { format, parseISO, addMonths } from 'date-fns';
import { Plus, ChevronRight, ArrowUp, ArrowDown } from 'lucide-react';

export const Snapshots: React.FC = () => {
  const { data } = useData();
  const navigate = useNavigate();
  const [sortDesc, setSortDesc] = useState(true); // Default newest first

  const handleCreateNextMonth = () => {
    let nextDate = format(new Date(), 'yyyy-MM-01');
    if (data.snapshots.length > 0) {
      const lastDate = parseISO(data.snapshots[0].date);
      nextDate = format(addMonths(lastDate, 1), 'yyyy-MM-01');
    }
    navigate(`/snapshots/${nextDate}`);
  };

  const sortedSnapshots = [...data.snapshots].sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortDesc ? timeB - timeA : timeA - timeB;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">History</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Snapshot archive</p>
        </div>
        <div className="flex gap-3">
             <button 
                onClick={() => setSortDesc(!sortDesc)}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors text-sm font-medium"
            >
                {sortDesc ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
                {sortDesc ? 'Newest' : 'Oldest'}
            </button>
            <button 
            onClick={handleCreateNextMonth}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-900/20 font-medium"
            >
            <Plus size={18} /> New Snapshot
            </button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white dark:bg-slate-850/50 rounded-2xl border border-slate-200 dark:border-slate-800/60 overflow-hidden shadow-sm dark:shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-5 font-display tracking-wide text-xs uppercase">Date</th>
                <th className="px-6 py-5 text-right font-display tracking-wide text-xs uppercase">Assets</th>
                <th className="px-6 py-5 text-right font-display tracking-wide text-xs uppercase">Debts</th>
                <th className="px-6 py-5 text-right font-display tracking-wide text-xs uppercase">Net Worth</th>
                <th className="px-6 py-5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {sortedSnapshots.map((snap) => (
                <tr key={snap.date} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group" onClick={() => navigate(`/snapshots/${snap.date}`)}>
                  <td className="px-6 py-5 text-slate-900 dark:text-white font-medium">
                    {format(parseISO(snap.date), 'MMMM yyyy')}
                  </td>
                  <td className="px-6 py-5 text-right text-emerald-600 dark:text-emerald-400 font-mono tracking-tight">
                    {formatCurrency(snap.totalAssets, snap.currency)}
                  </td>
                  <td className="px-6 py-5 text-right text-rose-600 dark:text-rose-400 font-mono tracking-tight">
                    {formatCurrency(snap.totalDebts, snap.currency)}
                  </td>
                  <td className="px-6 py-5 text-right text-cyan-600 dark:text-cyan-400 font-bold font-mono tracking-tight group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors">
                    {formatCurrency(snap.netWorth, snap.currency)}
                  </td>
                  <td className="px-6 py-5 text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-500 transition-colors">
                    <ChevronRight size={18} />
                  </td>
                </tr>
              ))}
              {data.snapshots.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    No snapshots recorded yet. Create one to start tracking.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
          {sortedSnapshots.map((snap) => (
              <div 
                key={snap.date} 
                onClick={() => navigate(`/snapshots/${snap.date}`)}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between active:bg-slate-50 dark:active:bg-slate-700 transition-colors"
              >
                  <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                          {format(parseISO(snap.date), 'MMM yyyy')}
                      </h3>
                      <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                         {formatCurrency(snap.netWorth, snap.currency)}
                      </p>
                  </div>
                  <div className="text-right">
                      <div className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                          + {formatCurrency(snap.totalAssets, snap.currency)}
                      </div>
                      <div className="text-xs text-rose-600 dark:text-rose-400 font-mono">
                          - {formatCurrency(snap.totalDebts, snap.currency)}
                      </div>
                  </div>
                  <ChevronRight className="text-slate-400" size={20} />
              </div>
          ))}
          {data.snapshots.length === 0 && (
            <div className="text-center py-12 text-slate-500">
                No snapshots yet.
            </div>
          )}
      </div>
    </div>
  );
};