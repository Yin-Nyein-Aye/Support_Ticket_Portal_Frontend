import React, { useEffect, useState } from 'react';
import { X, Save } from 'lucide-react';

const EditOrgModal = ({ isOpen, onClose, onSave, orgData }) => {
  const [name, setName] = useState('');

  // Sync state when modal opens with specific org data
  useEffect(() => {
    if (orgData) {
      setName(orgData.name);
    }
  }, [orgData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...orgData,
      name,
    });
  };


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose} 
      />

      {/* Container */}
      <div className="relative bg-white w-full max-w-[360px] rounded-[28px] shadow-2xl border border-slate-200/50 overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800 text-[15px] tracking-tight">Edit Organization</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-200/50 rounded-full text-slate-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form className="p-2 space-y-6" onSubmit={handleSubmit} >
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              Organization Name
            </label>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              autoFocus
              className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all" 
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 py-2.5 text-[13px] font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-[1.5] flex items-center justify-center gap-2 py-2.5 bg-black text-white rounded-xl text-[13px] font-bold shadow-lg hover:bg-slate-800 transition-all active:scale-[0.96]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditOrgModal;