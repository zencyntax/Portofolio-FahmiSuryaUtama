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
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2.5">
      {options.map((opt) => {
        const isSelected = opt.value === active;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.value)}
            className={`inline-flex min-h-11 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
              isSelected
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
