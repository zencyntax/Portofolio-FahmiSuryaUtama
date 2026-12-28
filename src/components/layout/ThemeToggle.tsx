import { PiMoonBold, PiSunBold } from 'react-icons/pi';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { dict } = useLanguage();
  const label = theme === 'dark' ? dict.nav.switchToLight : dict.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="nav-island pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] active:scale-95"
    >
      {theme === 'dark' ? (
        <PiSunBold aria-hidden="true" className="h-4 w-4" />
      ) : (
        <PiMoonBold aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
}
