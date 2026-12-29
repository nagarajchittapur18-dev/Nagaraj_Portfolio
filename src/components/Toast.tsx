import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, CheckCircle2, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 0.9, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[100] max-w-sm rounded-2xl border border-[#22b8ff]/45 bg-[#07142b]/95 px-4 py-3.5 text-sm text-white shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(30,107,255,0.28)] backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            {toast.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5ee7ff]" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5ee7ff]" />
            )}
            <p className="leading-relaxed text-[#d7e5fb]">{toast.text}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-1 shrink-0 rounded-md p-0.5 text-[#8aa0c4] transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
