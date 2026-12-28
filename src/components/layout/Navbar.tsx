import { useState } from 'react';
import { motion } from 'motion/react';
import { PiListBold } from 'react-icons/pi';
import { profile } from '../../data/profile';
import { useLanguage } from '../../i18n/LanguageContext';
import { useActiveSection, type SectionId } from '../../hooks/useActiveSection';
import { Magnetic } from '../motion/Magnetic';
import { LangToggle } from './LangToggle';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu, type NavItem } from './MobileMenu';

export function Navbar() {
  const { dict } = useLanguage();
  const activeId = useActiveSection();
  const [hoveredId, setHoveredId] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NavItem[] = [
    { id: 'home', label: dict.nav.home },
    { id: 'about', label: dict.nav.about },
    { id: 'projects', label: dict.nav.projects },
    { id: 'certificates', label: dict.nav.certificates },
    { id: 'experience', label: dict.nav.experience },
    { id: 'contact', label: dict.nav.contact },
  ];

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Magnetic>
            <a
              href="#home"
              className="nav-island pointer-events-auto inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold tracking-[-0.02em] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              {profile.brandName}
            </a>
          </Magnetic>

          <nav
            aria-label={dict.nav.primaryNavAria}
            onMouseLeave={() => setHoveredId(null)}
            className="nav-island pointer-events-auto hidden rounded-full p-1 lg:block"
          >
            <ul className="flex items-center gap-0.5">
              {items.map((item) => {
                const isActive = activeId === item.id;
                const isHovered = hoveredId === item.id && !isActive;

                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onFocus={() => setHoveredId(item.id)}
                      className={`relative inline-flex min-h-9 items-center rounded-full px-4 py-1.5 text-[0.8125rem] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--on-accent)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[var(--accent)]"
                        />
                      )}
                      {isHovered && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 440,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full bg-[var(--bg-subtle)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex sm:items-center sm:gap-2">
              <LangToggle />
              <ThemeToggle />
            </div>

            <Magnetic className="hidden xl:inline-flex">
              <a
                href="#contact"
                className="nav-island pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold tracking-[-0.01em] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                {profile.available && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--status-available)]"
                  />
                )}
                <span>{dict.nav.cta}</span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={dict.nav.menuAriaOpen}
              className="nav-island pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold tracking-wide text-[var(--text-main)] transition-colors hover:border-[var(--accent)] lg:hidden"
            >
              <PiListBold aria-hidden="true" className="h-4 w-4" />
              <span>{dict.nav.menuOpen}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={items}
        activeId={activeId}
      />
    </>
  );
}
