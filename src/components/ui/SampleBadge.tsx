import { useLanguage } from '../../i18n/LanguageContext';

interface SampleBadgeProps {
  show?: boolean;
  className?: string;
}

export function SampleBadge({ show, className = '' }: SampleBadgeProps) {
  const { dict } = useLanguage();
  if (!show) return null;

  return (
    <span
      title={dict.meta.sampleHint}
      className={`inline-flex items-center rounded-md border border-[var(--border-control)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[0.6875rem] font-semibold tracking-[0.06em] text-[var(--text-muted)] ${className}`}
    >
      {dict.meta.sampleBadge}
    </span>
  );
}
