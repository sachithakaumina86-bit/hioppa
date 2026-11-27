import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

export function ToastNotification() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 right-6 z-50 pointer-events-none bg-primary-container text-on-primary px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 max-w-sm"
          role="status"
          aria-live="polite"
        >
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              toast.tone === 'error'
                ? 'bg-error text-on-error'
                : 'bg-secondary text-on-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {toast.tone === 'error' ? 'error' : 'check'}
            </span>
          </span>
          <div className="min-w-0">
            <div className="font-label-md text-on-primary font-bold truncate">{toast.title}</div>
            <div className="font-body-sm text-slate-300 truncate">{toast.subtitle}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
