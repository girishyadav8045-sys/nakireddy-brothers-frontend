import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 1000);
  }, []);

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, show: false }));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      <AnimatePresence>
        {toast.show && (
          <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              className={`
                min-w-[320px] max-w-md bg-white rounded-3xl shadow-2xl border-2 p-6 flex items-center gap-5 pointer-events-auto
                ${toast.type === 'success' ? 'border-emerald-500/20 bg-emerald-50/50' :
                  toast.type === 'error' ? 'border-red-500/20 bg-red-50/50' :
                    'border-blue-500/20 bg-blue-50/50'}
              `}
            >
              <div className={`
                w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg
                ${toast.type === 'success' ? 'bg-emerald-500 text-white shadow-emerald-500/20' :
                  toast.type === 'error' ? 'bg-red-500 text-white shadow-red-500/20' :
                    'bg-blue-500 text-white shadow-blue-500/20'}
              `}>
                {toast.type === 'success' && <Check size={28} strokeWidth={3} />}
                {toast.type === 'error' && <X size={28} strokeWidth={3} />}
                {toast.type === 'info' && <Info size={28} strokeWidth={3} />}
                {toast.type === 'warning' && <AlertCircle size={28} strokeWidth={3} />}
              </div>

              <div className="flex flex-col gap-1">
                {toast.type !== 'error' && (
                  <span className={`text-lg font-black uppercase tracking-tight ${toast.type === 'success' ? 'text-emerald-800' : 'text-blue-800'}`}>
                    {toast.type === 'success' ? 'Success!' : 'Notice'}
                  </span>
                )}
                <p className="text-gray-600 font-medium leading-tight">
                  {toast.message}
                </p>
              </div>


            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
};
