import { useEffect, useRef, useState } from 'react';
import { PiArrowUpBold } from 'react-icons/pi';
import { profile } from '../../data/profile';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

const FOOTER_CHARS = Array.from('FAHMI SURYA');
const WAVE_AMP = [1.4, 0.55, 1.95, 0.85, 1.35, 0, 1.75, 0.7, 1.25, 1.6, 0.9];

function readWibTime(): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Footer() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const wordRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [wibTime, setWibTime] = useState<string>(readWibTime);

  useEffect(() => {
    const timer = window.setInterval(() => setWibTime(readWibTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const updateStretch = () => {
      const box = wordRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const raw =
        1 - (rect.bottom - window.innerHeight + 36) / (window.innerHeight * 0.75);
      const q = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - q, 3);

      charRefs.current.forEach((span, idx) => {
        if (!span) return;
        const base = 0.24 + (1 - 0.24) * eased;
        const wave = (WAVE_AMP[idx % WAVE_AMP.length] ?? 1) * Math.sin(q * Math.PI) * 0.36;
        const scaleY = Math.min(1.42, Math.max(0.22, base + wave));
        span.style.transform = `scaleY(${scaleY.toFixed(3)})`;
      });
    };

    updateStretch();
    window.addEventListener('scroll', updateStretch, { passive: true });
    window.addEventListener('resize', updateStretch, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateStretch);
      window.removeEventListener('resize', updateStretch);
    };
  }, [reduced]);

  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-[var(--border-card)] bg-[var(--bg-card)] pt-12 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-[var(--text-main)] transition-colors hover:text-[var(--accent-text)] sm:text-2xl"
            >
              {profile.email}
            </a>
            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
              {l(profile.location)}
              {wibTime ? ` · ${wibTime} WIB (${dict.footer.localTimeLabel})` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#about"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold text-[var(--text-muted)] transition-all hover:translate-x-0.5 hover:text-[var(--text-main)]"
            >
              {dict.nav.about}
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold text-[var(--text-muted)] transition-all hover:translate-x-0.5 hover:text-[var(--text-main)]"
            >
              {dict.nav.projects}
            </a>
            <a
              href="#certificates"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold text-[var(--text-muted)] transition-all hover:translate-x-0.5 hover:text-[var(--text-main)]"
            >
              {dict.nav.certificates}
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold text-[var(--text-muted)] transition-all hover:translate-x-0.5 hover:text-[var(--text-main)]"
            >
              {dict.nav.experience}
            </a>
            <a
              href="#home"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-4 text-xs font-bold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              <span>{dict.footer.backToTop}</span>
              <PiArrowUpBold aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div
          ref={wordRef}
          aria-hidden="true"
          className="mt-10 flex h-[clamp(4.4rem,16vw,14.5rem)] items-end justify-between overflow-hidden pt-6 select-none"
        >
          {FOOTER_CHARS.map((ch, idx) =>
            ch === ' ' ? (
              <span key={`sp-${idx}`} className="inline-block w-[3vw]" />
            ) : (
              <span
                key={`${ch}-${idx}`}
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                className={`inline-block origin-bottom font-display text-[clamp(3rem,14.5vw,13.2rem)] leading-[0.76] uppercase will-change-transform ${
                  idx < 5 ? 'text-[var(--accent)]' : 'text-[var(--text-main)]'
                }`}
              >
                {ch}
              </span>
            ),
          )}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[var(--border-card)] pt-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {profile.fullName}. {dict.footer.rights}
          </p>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em]">
            {profile.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
