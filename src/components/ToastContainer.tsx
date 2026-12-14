import { Check, Heart, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-xs w-[calc(100%-2.5rem)] sm:w-auto pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 36, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="pointer-events-auto flex items-start gap-2.5 bg-[#FAF6F0] text-[#172335] border border-[#E8C9AD] rounded-lg px-3.5 py-2.5 shadow-lg"
          >
            <div className="w-6 h-6 rounded-full bg-[#172335] flex items-center justify-center shrink-0 mt-0.5">
              {toast.type === 'wishlist' ? (
                <Heart className="w-3 h-3 text-[#E8C9AD]" />
              ) : toast.type === 'cart' ? (
                <Check className="w-3 h-3 text-[#E8C9AD]" />
              ) : (
                <Info className="w-3 h-3 text-[#E8C9AD]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#172335] leading-snug">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-[11px] text-[#172335]/65 mt-0.5 truncate">{toast.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#172335]/55 hover:text-[#172335] p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
