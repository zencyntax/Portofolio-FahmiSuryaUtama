import { motion } from 'motion/react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterPillsProps<T extends string> {
  options: FilterOption<T>[];
  active: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

export function FilterPills<T extends string>({
  options,
  active,
  onChange,
  ariaLabel,
}: FilterPillsProps<T>) {
  const reduced = useReducedMotionPref();

  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2.5">
      {options.map((opt) => {
        const isSelected = opt.value === active;
        return (
          <motion.button
            key={opt.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.value)}
            whileHover={reduced ? undefined : { y: -1 }}
            whileTap={reduced ? undefined : { scale: 0.96 }}
            className={`relative inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              isSelected
                ? 'border-[var(--accent)] text-[var(--on-accent)]'
                : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId="cert-filter-active"
                aria-hidden="true"
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[var(--accent)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
