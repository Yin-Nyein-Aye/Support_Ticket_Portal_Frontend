import React, { useEffect, useState } from 'react';
import { X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EditTicketModal = ({ isOpen, onClose, onUpdate, ticket }) => {
  const [formData, setFormData] = useState({ subject: '', message: '', priority: 'Normal' });

  useEffect(() => {
    if (ticket) {
      setFormData({
        subject: ticket.title || '',
        message: ticket.description || '',
        priority: ticket.priority || 'Normal'
      });
    }
  }, [ticket]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({
      ...ticket,
      title: formData.subject,
      description: formData.message,
      priority: formData.priority,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && ticket && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" 
            onClick={onClose} 
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 350,
              duration: 0.2 
            }}
            className="relative bg-white w-full max-w-md rounded-[32px] shadow-2xl border border-slate-200/50 overflow-hidden"
          >
            
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="font-black text-slate-800 text-xs uppercase tracking-widest leading-none">Edit Ticket</h3>
                <span className="text-[10px] text-indigo-600 font-black bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100 uppercase inline-block mt-1">
                  ID: {ticket.id}
                </span>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 hover:bg-slate-200/50 rounded-full transition-colors text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              
              {/* Title Field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Subject
                </label>
                <input 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required 
                  className="w-full border border-slate-200 bg-slate-50/50 rounded-2xl px-4 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all placeholder:text-slate-300" 
                />
              </div>

              {/* Description Field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Description
                </label>
                <textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required 
                  rows="4" 
                  className="w-full border border-slate-200 bg-slate-50/50 rounded-2xl px-4 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none placeholder:text-slate-300" 
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={onClose} 
                  className="flex-1 px-4 py-3.5 text-[12px] font-black text-slate-500 hover:bg-slate-100 rounded-2xl transition-all uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white rounded-2xl text-[12px] font-black uppercase tracking-wider shadow-lg shadow-indigo-100 hover:bg-slate-800 transition-all active:scale-[0.98]"
                >
                  <span>Update Ticket</span>
                  <Save className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EditTicketModal;