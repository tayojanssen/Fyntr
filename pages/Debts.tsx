import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { DebtCategory, DebtItem } from '../types';
import { DEBT_CATEGORIES } from '../constants';
import { Plus, Edit2, Trash2, X, FileText, CreditCard } from 'lucide-react';

export const Debts: React.FC = () => {
  const { data, addDebt, updateDebt, deleteDebt } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<DebtItem>>({
    currency: 'EUR',
    balanceType: 'manual',
    isActive: true,
    categoryId: DebtCategory.CreditCard,
    notes: ''
  });

  const handleOpenModal = (debt?: DebtItem) => {
    if (debt) {
      setEditingId(debt.id);
      setFormData(debt);
    } else {
      setEditingId(null);
      setFormData({
        currency: 'EUR',
        balanceType: 'manual',
        isActive: true,
        categoryId: DebtCategory.CreditCard,
        name: '',
        notes: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingId) {
      updateDebt(formData as DebtItem);
    } else {
      addDebt({
        ...formData,
        id: crypto.randomUUID(),
      } as DebtItem);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">Debts</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage liabilities & loans</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-900/20 font-medium"
        >
          <Plus size={18} /> Add Debt
        </button>
      </div>

      <div className="grid gap-4">
        {data.debts.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-850/50 rounded-2xl border border-slate-200 dark:border-slate-800 border-dashed">
            <div className="bg-slate-100 dark:bg-slate-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="text-slate-500 dark:text-slate-600" size={32} />
            </div>
            <p className="text-slate-500 dark:text-slate-400">No debts tracked.</p>
          </div>
        ) : (
          data.debts.map((debt) => (
            <div key={debt.id} className="bg-white dark:bg-slate-850/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group shadow-sm dark:shadow-none">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg">{debt.name}</h3>
                  <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-rose-400 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-full font-medium">{debt.categoryId}</span>
                  {!debt.isActive && <span className="text-xs bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-500 border border-emerald-200 dark:border-emerald-900/50 px-2.5 py-1 rounded-full">Paid Off</span>}
                </div>
                {debt.notes && (
                  <div className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                    <FileText size={12} />
                    {debt.notes.length > 60 ? debt.notes.substring(0, 60) + '...' : debt.notes}
                  </div>
                )}
              </div>
              <div className="flex gap-2 w-full sm:w-auto sm:opacity-60 sm:group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenModal(debt)} className="flex-1 sm:flex-none flex items-center justify-center p-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-transparent hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-transparent">
                  <Edit2 size={18} />
                </button>
                <button onClick={() => { if(confirm('Delete this debt?')) deleteDebt(debt.id); }} className="flex-1 sm:flex-none flex items-center justify-center p-2.5 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-100 dark:bg-transparent hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors border border-slate-200 dark:border-transparent">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 dark:bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full">
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">{editingId ? 'Edit Debt' : 'New Debt'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-slate-400 hover:text-slate-900 dark:hover:text-white" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Debt Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name || ''} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
                <div className="relative">
                    <select 
                    value={formData.categoryId} 
                    onChange={e => setFormData({...formData, categoryId: e.target.value as DebtCategory})}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500/50 outline-none appearance-none"
                    >
                    {DEBT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                </div>
              </div>

              <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Status</label>
                  <div className="relative">
                    <select 
                    value={formData.isActive ? 'active' : 'inactive'} 
                    onChange={e => setFormData({...formData, isActive: e.target.value === 'active'})}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500/50 outline-none appearance-none"
                    >
                        <option value="active">Active</option>
                        <option value="inactive">Paid Off / Archived</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                  </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Notes</label>
                <textarea
                  value={formData.notes || ''}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white h-24 outline-none focus:ring-2 focus:ring-rose-500/50 resize-none"
                  placeholder="Details..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-rose-600 text-white rounded-xl hover:bg-rose-500 transition-colors font-semibold shadow-lg shadow-rose-900/20">Save Debt</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};