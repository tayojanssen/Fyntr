import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { AssetCategory, AssetItem } from '../types';
import { ASSET_CATEGORIES } from '../constants';
import { Plus, Edit2, Trash2, X, Calculator, FileText, Wallet } from 'lucide-react';

export const Assets: React.FC = () => {
  const { data, addAsset, updateAsset, deleteAsset } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<AssetItem>>({
    currency: 'EUR',
    valuationType: 'manual',
    isActive: true,
    categoryId: AssetCategory.Cash
  });

  const handleOpenModal = (asset?: AssetItem) => {
    if (asset) {
      setEditingId(asset.id);
      setFormData(asset);
    } else {
      setEditingId(null);
      setFormData({
        currency: 'EUR',
        valuationType: 'manual',
        isActive: true,
        categoryId: AssetCategory.Cash,
        name: '',
        purchasePrice: 0,
        usefulLifeMonths: 0,
        salvageValue: 0,
        purchaseDate: new Date().toISOString().split('T')[0],
        notes: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingId) {
      updateAsset(formData as AssetItem);
    } else {
      addAsset({
        ...formData,
        id: crypto.randomUUID(),
      } as AssetItem);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display tracking-tight">Assets</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage your portfolio items</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-900/20 font-medium"
        >
          <Plus size={18} /> Add Asset
        </button>
      </div>

      <div className="grid gap-4">
        {data.assets.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-850/50 rounded-2xl border border-slate-200 dark:border-slate-800 border-dashed">
            <div className="bg-slate-100 dark:bg-slate-800/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="text-slate-500 dark:text-slate-600" size={32} />
            </div>
            <p className="text-slate-500 dark:text-slate-400">No assets tracked yet.</p>
          </div>
        ) : (
          data.assets.map((asset) => (
            <div key={asset.id} className="bg-white dark:bg-slate-850/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group shadow-sm dark:shadow-none">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg">{asset.name}</h3>
                  <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-cyan-400 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-full font-medium">{asset.categoryId}</span>
                  {!asset.isActive && <span className="text-xs bg-rose-50 dark:bg-rose-950/30 text-rose-500 border border-rose-200 dark:border-rose-900/50 px-2.5 py-1 rounded-full">Inactive</span>}
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  {asset.valuationType === 'depreciating' && (
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Calculator size={12} className="text-cyan-600 dark:text-cyan-500" />
                      <span>Depreciating: Purchased {asset.purchaseDate} for €{asset.purchasePrice}</span>
                    </div>
                  )}
                  {asset.notes && (
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <FileText size={12} />
                      {asset.notes.length > 50 ? asset.notes.substring(0, 50) + '...' : asset.notes}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto sm:opacity-60 sm:group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenModal(asset)} className="flex-1 sm:flex-none flex items-center justify-center p-2.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-transparent hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-transparent">
                  <Edit2 size={18} />
                </button>
                <button onClick={() => { if(confirm('Delete this asset? History will be affected.')) deleteAsset(asset.id); }} className="flex-1 sm:flex-none flex items-center justify-center p-2.5 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-100 dark:bg-transparent hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors border border-slate-200 dark:border-transparent">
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
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">{editingId ? 'Edit Asset' : 'New Asset'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-slate-400 hover:text-slate-900 dark:hover:text-white" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Asset Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name || ''} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700"
                  placeholder="e.g. Main Savings"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
                <div className="relative">
                    <select 
                    value={formData.categoryId} 
                    onChange={e => setFormData({...formData, categoryId: e.target.value as AssetCategory})}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none appearance-none"
                    >
                    {ASSET_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Type</label>
                  <div className="relative">
                    <select 
                        value={formData.valuationType} 
                        onChange={e => setFormData({...formData, valuationType: e.target.value as any})}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none appearance-none"
                    >
                        <option value="manual">Manual</option>
                        <option value="depreciating">Depreciating</option>
                    </select>
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                  </div>
                </div>
                <div className="flex-1">
                   <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Status</label>
                   <div className="relative">
                    <select 
                        value={formData.isActive ? 'active' : 'inactive'} 
                        onChange={e => setFormData({...formData, isActive: e.target.value === 'active'})}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500/50 outline-none appearance-none"
                    >
                        <option value="active">Active</option>
                        <option value="inactive">Archived</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                   </div>
                </div>
              </div>

              {formData.valuationType === 'depreciating' && (
                <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl space-y-4 border border-slate-200 dark:border-slate-700/50">
                  <h4 className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                    <Calculator size={16} /> Depreciation Engine
                  </h4>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Purchase Price</label>
                    <input 
                      type="number" 
                      value={formData.purchasePrice || 0} 
                      onChange={e => setFormData({...formData, purchasePrice: Number(e.target.value)})}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Purchase Date</label>
                      <input 
                        type="date" 
                        value={formData.purchaseDate || ''} 
                        onChange={e => setFormData({...formData, purchaseDate: e.target.value})}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Useful Life (Mos)</label>
                      <input 
                        type="number" 
                        value={formData.usefulLifeMonths || 0} 
                        onChange={e => setFormData({...formData, usefulLifeMonths: Number(e.target.value)})}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">Salvage Value</label>
                      <input 
                        type="number" 
                        value={formData.salvageValue || 0} 
                        onChange={e => setFormData({...formData, salvageValue: Number(e.target.value)})}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                      />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Notes</label>
                <textarea
                  value={formData.notes || ''}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white h-24 outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
                  placeholder="Details..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-cyan-600 text-white rounded-xl hover:bg-cyan-500 transition-colors font-semibold shadow-lg shadow-cyan-500/20">Save Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};