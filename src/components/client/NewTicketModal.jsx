import React from 'react';
import { X, Send, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewTicketModal = ({ isOpen, onClose, onCreate, serverErrors, isPending }) => {
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const payload = {
      title: formData.get('subject'),
      description: formData.get('message'),
      priority_id: 1, 
      status: 'Open',
    };
    
    onCreate(payload);
  };

  // Helper to get error message for a field
  const getFieldError = (field) => {
    // Backend uses 'title' and 'description'
    const errorKey = field === 'subject' ? 'title' : 'description';
    return serverErrors?.[errorKey]?.[0];
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" 
            onClick={onClose} 
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative bg-white w-full max-w-md rounded-[32px] shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-black text-slate-800 text-[11px] uppercase tracking-widest">New Support Ticket</h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-200/50 rounded-full transition-colors text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>
              
              {/* Subject Field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Subject
                </label>
                <input 
                  name="subject" 
                  disabled={isPending}
                  placeholder="What's happening?"
                  className={`w-full border rounded-2xl px-4 py-3 text-sm font-bold outline-none transition-all ${
                    getFieldError('subject') 
                      ? "border-red-300 bg-red-50/30 focus:ring-red-500/10 focus:border-red-500" 
                      : "border-slate-200 bg-slate-50/50 focus:ring-indigo-500/10 focus:border-indigo-500"
                  }`} 
                />
                <AnimatePresence>
                  {getFieldError('subject') && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] text-red-600 font-bold flex items-center gap-1 ml-1"
                    >
                      <AlertCircle className="w-3 h-3" /> {getFieldError('subject')}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Message Field */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Description
                </label>
                <textarea 
                  name="message" 
                  disabled={isPending}
                  rows="4" 
                  placeholder="Provide more details..."
                  className={`w-full border rounded-2xl px-4 py-3 text-sm font-bold outline-none resize-none transition-all ${
                    getFieldError('message') 
                      ? "border-red-300 bg-red-50/30 focus:ring-red-500/10 focus:border-red-500" 
                      : "border-slate-200 bg-slate-50/50 focus:ring-indigo-500/10 focus:border-indigo-500"
                  }`} 
                />
                <AnimatePresence>
                  {getFieldError('message') && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] text-red-600 font-bold flex items-center gap-1 ml-1"
                    >
                      <AlertCircle className="w-3 h-3" /> {getFieldError('message')}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={onClose} 
                  className="flex-1 px-4 py-3.5 text-[11px] font-black text-slate-500 hover:bg-slate-100 rounded-2xl transition-all uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isPending}
                  className="flex-[2] flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white rounded-2xl text-[11px] font-black uppercase tracking-wider shadow-lg hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Create Ticket</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default NewTicketModal;