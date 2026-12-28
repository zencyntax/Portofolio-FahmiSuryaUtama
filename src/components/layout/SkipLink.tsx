import { useLanguage } from '../../i18n/LanguageContext';

export function SkipLink() {
  const { dict } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[var(--on-accent)] focus:shadow-lg"
    >
      {dict.meta.skipToContent}
    </a>
  );
}
