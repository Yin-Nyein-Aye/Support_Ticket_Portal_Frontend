import React from 'react';
import { X, Trash2, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, title }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Backdrop Animation */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" 
            onClick={onClose} 
          />

          {/* Modal Container Animation */}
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
            className="relative bg-white w-full max-w-sm rounded-[40px] shadow-2xl border border-red-50 overflow-hidden"
          >
            
            {/* Close Button */}
            <button 
              onClick={onClose} 
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-10 text-center">
              {/* Animated Warning Icon */}
              <motion.div 
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
              >
                <AlertTriangle className="w-10 h-10" />
              </motion.div>

              <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Delete Ticket?</h3>
              <p className="text-[13px] font-bold text-slate-400 mb-8 px-4 leading-relaxed">
                Are you sure you want to delete <span className="text-slate-700 italic">"{title}"</span>? 
                This action is permanent and cannot be undone.
              </p>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  className="w-full py-4 bg-red-500 text-white rounded-2xl text-[12px] font-black uppercase tracking-widest shadow-lg shadow-red-100 hover:bg-red-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Permanently
                </button>
                
                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl text-[12px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all active:scale-[0.98]"
                >
                  No, Keep it.
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DeleteConfirmModal;