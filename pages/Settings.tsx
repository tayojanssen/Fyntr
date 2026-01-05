import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Download, Upload, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { AssetItem, DebtItem } from '../types';

export const Settings: React.FC = () => {
  const { data, importData, resetData } = useData();
  const [csvInput, setCsvInput] = useState('');
  const [importStatus, setImportStatus] = useState<{success: boolean, message: string} | null>(null);

  const handleExportJson = () => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `networth_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportCsv = () => {
    let csvContent = "date,type,name,category,value\n";
    const assetMap = new Map<string, AssetItem>(data.assets.map(a => [a.id, a]));
    const debtMap = new Map<string, DebtItem>(data.debts.map(d => [d.id, d]));

    data.snapshots.forEach(snap => {
        Object.entries(snap.assetValues).forEach(([id, val]) => {
            const asset = assetMap.get(id);
            if (asset) csvContent += `${snap.date},asset,${asset.name},${asset.categoryId},${val}\n`;
        });
        Object.entries(snap.debtValues).forEach(([id, val]) => {
            const debt = debtMap.get(id);
            if (debt) csvContent += `${snap.date},debt,${debt.name},${debt.categoryId},${val}\n`;
        });
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `networth_snapshots_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = () => {
    if (!csvInput) return;
    const result = importData(csvInput);
    setImportStatus(result);
    if (result.success) setCsvInput('');
  };

  const handleClearData = () => {
      if (confirm("WARNING: This will delete ALL your data locally. This cannot be undone. Are you sure?")) {
          resetData();
          alert("All data cleared.");
      }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">System Settings</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Data management & configuration</p>
      </div>

      <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-2 uppercase tracking-wider">
            <Download size={16} className="text-cyan-600 dark:text-cyan-500" /> Data Export
        </h3>
        <p className="text-sm text-slate-500 mb-6">Create backups of your financial database.</p>
        <div className="flex gap-4">
            <button onClick={handleExportJson} className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-xl text-sm font-medium transition-colors">
                Backup JSON (Full)
            </button>
            <button onClick={handleExportCsv} className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-xl text-sm font-medium transition-colors">
                Export Snapshots CSV
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-sm dark:shadow-lg">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-2 uppercase tracking-wider">
            <Upload size={16} className="text-cyan-600 dark:text-cyan-500" /> Data Import
        </h3>
        <p className="text-sm text-slate-500 mb-4">Ingest CSV data. Format: <code className="bg-slate-100 dark:bg-slate-900 px-1 py-0.5 rounded text-cyan-600 dark:text-cyan-400">date, type, name, category, value</code></p>
        
        <textarea 
            className="w-full h-32 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none resize-none placeholder:text-slate-400 dark:placeholder:text-slate-700"
            placeholder={`2024-01-01, asset, Savings Account, Cash, 5000\n2024-01-01, debt, Car Loan, Loan, 2000`}
            value={csvInput}
            onChange={e => setCsvInput(e.target.value)}
        />
        
        {importStatus && (
            <div className={`mt-4 p-3 rounded-lg flex items-center gap-2 text-sm border ${importStatus.success ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50' : 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900/50'}`}>
                {importStatus.success ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                {importStatus.message}
            </div>
        )}

        <div className="mt-6">
            <button onClick={handleImport} className="px-5 py-2.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 rounded-xl text-sm font-bold transition-colors">
                Process Import
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-850/50 p-6 rounded-2xl border border-rose-200 dark:border-rose-900/30 shadow-sm dark:shadow-lg relative overflow-hidden">
        <div className="hidden dark:block absolute top-0 right-0 p-16 bg-rose-500/5 blur-[50px] pointer-events-none"></div>
        <h3 className="text-sm font-semibold text-rose-600 dark:text-rose-400 mb-4 flex items-center gap-2 uppercase tracking-wider relative z-10">
            <Trash2 size={16} /> Danger Zone
        </h3>
        <p className="text-sm text-slate-500 mb-6 relative z-10">Irreversibly wipe all local storage data.</p>
        <button onClick={handleClearData} className="relative z-10 px-5 py-2.5 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl text-sm font-medium transition-colors">
            Reset Everything
        </button>
      </div>

      <div className="py-8 text-center border-t border-slate-200 dark:border-slate-800/50 mt-10">
        <p className="text-sm font-medium text-slate-500 font-display">Fyntr v1.0</p>
        <p className="text-[10px] text-slate-600 mt-2 uppercase tracking-widest font-bold font-display">Made by Tayo</p>
      </div>
    </div>
  );
};