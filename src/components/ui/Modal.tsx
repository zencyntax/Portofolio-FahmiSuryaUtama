import { useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PiXBold } from 'react-icons/pi';
import { useDialogTrap } from '../../hooks/useDialogTrap';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  closeLabel: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  titleId,
  closeLabel,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  useDialogTrap(isOpen, panelRef, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[var(--glass-modal)] backdrop-blur-md"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`relative z-10 max-h-[88svh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl border border-[var(--border-control)] bg-[var(--bg-card)] p-5 shadow-2xl sm:p-7`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute top-3.5 right-3.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[var(--border-control)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] active:scale-95"
            >
              <PiXBold aria-hidden="true" className="h-4 w-4" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
