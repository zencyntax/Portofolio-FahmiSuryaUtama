import { motion } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { Lang } from '../../data/types';

export function LangToggle() {
  const { lang, setLang, dict } = useLanguage();
  const options: Lang[] = ['id', 'en'];

  return (
    <div
      role="group"
      aria-label={dict.nav.langGroupAria}
      className="nav-island pointer-events-auto inline-flex min-h-11 items-center rounded-full p-1"
    >
      {options.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`relative inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
              active
                ? 'text-[var(--on-accent)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-active-pill"
                transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[var(--accent)]"
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
