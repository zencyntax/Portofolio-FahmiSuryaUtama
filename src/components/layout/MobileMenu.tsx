import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PiXBold } from 'react-icons/pi';
import { profile } from '../../data/profile';
import { useDialogTrap } from '../../hooks/useDialogTrap';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { useLanguage } from '../../i18n/LanguageContext';
import type { SectionId } from '../../hooks/useActiveSection';
import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';

export interface NavItem {
  id: SectionId;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  activeId: SectionId;
}

export function MobileMenu({ isOpen, onClose, items, activeId }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const { dict } = useLanguage();
  useDialogTrap(isOpen, panelRef, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.primaryNavAria}
          tabIndex={-1}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-main)] p-5 sm:p-7 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-card)] pb-4">
            <span className="text-base font-bold tracking-[-0.02em] text-[var(--text-main)]">
              {profile.brandName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={dict.nav.menuAriaClose}
              className="nav-island inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)]"
            >
              <PiXBold aria-hidden="true" className="h-4 w-4" />
              <span>{dict.nav.menuClose}</span>
            </button>
          </div>

          <nav aria-label={dict.nav.primaryNavAria} className="my-auto py-6">
            <ul className="space-y-1.5">
              {items.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={reduced ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.22 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={onClose}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-12 items-center justify-between rounded-2xl px-4 py-2 font-display text-3xl uppercase tracking-wide transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-tint)] text-[var(--accent-text)]'
                          : 'text-[var(--text-main)] hover:text-[var(--accent-text)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-card)] pt-4">
            <div className="flex items-center gap-2.5">
              <LangToggle />
              <ThemeToggle />
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-dark)]"
            >
              {profile.available && (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--on-accent)]"
                />
              )}
              <span>{dict.nav.cta}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
