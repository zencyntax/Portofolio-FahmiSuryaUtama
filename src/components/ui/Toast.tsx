import { AnimatePresence, motion } from 'motion/react';
import { PiCheckCircleBold, PiWarningCircleBold, PiXBold } from 'react-icons/pi';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface ToastMessage {
  id: number;
  kind: 'success' | 'error';
  text: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  closeLabel: string;
}

export function Toast({ toast, onDismiss, closeLabel }: ToastProps) {
  const reduced = useReducedMotionPref();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-sm justify-end sm:right-6 sm:bottom-6"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[var(--border-control)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-main)] shadow-xl"
          >
            {toast.kind === 'success' ? (
              <PiCheckCircleBold
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-available)]"
              />
            ) : (
              <PiWarningCircleBold
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
              />
            )}
            <p className="leading-snug">{toast.text}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={closeLabel}
              className="-my-1.5 -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
            >
              <PiXBold aria-hidden="true" className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
