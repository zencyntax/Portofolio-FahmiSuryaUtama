import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  PiArrowUpRightBold,
  PiCertificateBold,
  PiDownloadSimpleBold,
  PiFolderOpenBold,
  PiMapPinBold,
} from 'react-icons/pi';
import { gsap } from '../lib/gsap';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { certificates } from '../data/certificates';
import { formatTemplate, useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { TechIcon } from '../components/ui/TechIcon';
import { Magnetic } from '../components/motion/Magnetic';
import { SlotWordmark } from '../components/motion/SlotWordmark';
import type { TechIconKey } from '../data/types';

const HERO_DOCK_ICONS: { key: TechIconKey; label: string }[] = [
  { key: 'flutter', label: 'Flutter' },
  { key: 'python', label: 'Python' },
  { key: 'react', label: 'React' },
  { key: 'sql', label: 'SQL' },
  { key: 'gsap', label: 'GSAP' },
];

export function Hero() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const wordParallaxRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);

  const projectCount = projects.length;
  const certCount = certificates.length;
  const hasSampleProjects = projects.some((p) => p.placeholder);
  const hasSampleCerts = certificates.some((c) => c.placeholder);

  const socialEntries = (
    [
      { label: 'GITHUB', url: profile.socials.github },
      { label: 'LINKEDIN', url: profile.socials.linkedin },
      { label: 'INSTAGRAM', url: profile.socials.instagram },
    ] as const
  ).filter((item): item is { label: 'GITHUB' | 'LINKEDIN' | 'INSTAGRAM'; url: string } =>
    Boolean(item.url && item.url.trim().length > 0),
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('[data-hero-portrait]', {
          y: 44,
          opacity: 0,
          duration: 0.82,
        })
          .from(
            '[data-hero-stagger]',
            {
              y: 18,
              opacity: 0,
              duration: 0.52,
              stagger: 0.07,
            },
            '-=0.52',
          )
          .from(
            '[data-hero-card]',
            {
              y: 14,
              opacity: 0,
              duration: 0.45,
              stagger: 0.07,
            },
            '-=0.36',
          );

        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        });
        scrubTl
          .to(
            '[data-hero-word-stage]',
            { yPercent: -26, scale: 0.93, opacity: 0.2, ease: 'none' },
            0,
          )
          .to('[data-hero-port]', { xPercent: -8, ease: 'none' }, 0)
          .to('[data-hero-folio]', { xPercent: 8, ease: 'none' }, 0)
          .to('[data-hero-portrait-stage]', { yPercent: 10, ease: 'none' }, 0);
      });

      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const el = sectionRef.current;
        const wordEl = wordParallaxRef.current;
        const portraitEl = portraitParallaxRef.current;
        if (!el || !wordEl || !portraitEl) return;

        const wordX = gsap.quickTo(wordEl, 'x', { duration: 0.6, ease: 'power2.out' });
        const wordY = gsap.quickTo(wordEl, 'y', { duration: 0.6, ease: 'power2.out' });
        const portX = gsap.quickTo(portraitEl, 'x', { duration: 0.55, ease: 'power2.out' });

        // Portrait tracks mouse horizontally only so its lower edge stays grounded on the bottom bar.
        const onMove = (event: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
          wordX(nx * -20);
          wordY(ny * -10);
          portX(nx * 14);
        };

        const onLeave = () => {
          wordX(0);
          wordY(0);
          portX(0);
        };

        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        return () => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        };
      });
    },
    { scope: sectionRef },
  );

  const springHover = reduced
    ? undefined
    : { y: -3, scale: 1.02, transition: { type: 'spring' as const, stiffness: 420, damping: 26 } };
  const springTap = reduced ? undefined : { scale: 0.98 };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-editorial-grid relative flex min-h-svh flex-col justify-between overflow-hidden pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[22%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.17] blur-[120px]" />
        <div className="absolute bottom-[12%] left-[46%] h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent-dark)] opacity-[0.15] blur-[110px]" />

        <div className="relative mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="absolute top-20 left-4 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:left-6">
            +
          </span>
          <span className="absolute top-20 right-4 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:right-6">
            +
          </span>
          <span className="absolute bottom-16 left-4 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:left-6">
            +
          </span>
          <span className="absolute right-4 bottom-16 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:right-6">
            +
          </span>
        </div>
      </div>

      <div
        data-hero-word-stage
        className="pointer-events-none absolute inset-x-0 top-[14%] z-[5] flex justify-center sm:top-[17%] lg:top-[35%] lg:-translate-y-1/2"
      >
        <div ref={wordParallaxRef}>
          <SlotWordmark
            primaryWord={dict.hero.wordmarkPrimary}
            secondaryWord={dict.hero.wordmarkSecondary}
            toggleAriaLabel={dict.hero.wordmarkToggleAria}
          />
        </div>
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end overflow-hidden px-4 pt-6 pb-0 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-12 sm:items-end">
          <div
            data-hero-portrait-stage
            className="pointer-events-none order-1 flex items-end justify-center self-end pb-0 sm:order-2 sm:col-span-5 lg:order-2 lg:col-span-5"
          >
            <div ref={portraitParallaxRef} data-hero-portrait className="relative leading-none">
              <img
                src={profile.portraitSrc}
                alt={dict.hero.portraitAlt}
                width={profile.portraitWidth}
                height={profile.portraitHeight}
                fetchPriority="high"
                decoding="async"
                className="portrait-rim mx-auto block h-[270px] w-auto max-w-full align-bottom object-contain sm:h-[400px] lg:h-[min(66svh,545px)]"
              />
            </div>
          </div>

          <div className="pointer-events-auto relative order-2 pb-2 sm:order-1 sm:col-span-7 sm:pb-9 lg:order-1 lg:col-span-4 lg:pb-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[var(--bg-main)]/80 blur-xl"
            />

            <p
              data-hero-stagger
              className="font-script text-3xl font-bold text-[var(--accent-text)] sm:text-[2.25rem]"
            >
              {dict.hero.greeting}
            </p>

            <h1
              data-hero-stagger
              className="mt-0.5 font-display text-[clamp(2.35rem,4.9vw,4.15rem)] leading-[0.94] uppercase tracking-tight text-[var(--text-main)]"
            >
              <span className="block">{profile.firstName}</span>
              <span className="block">
                {profile.lastName}
                <span className="text-[var(--accent-text)]">.</span>
              </span>
            </h1>

            <p
              data-hero-stagger
              className="mt-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--accent-text)]"
            >
              {l(profile.role)}
            </p>

            <p
              data-hero-stagger
              className="mt-2.5 max-w-[310px] text-[0.84375rem] leading-relaxed text-[var(--text-muted)]"
            >
              {l(profile.bio)}
            </p>

            <div data-hero-stagger className="mt-5 flex flex-wrap items-center gap-2.5">
              <Magnetic>
                <motion.a
                  href="#projects"
                  whileHover={springHover}
                  whileTap={springTap}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-bold tracking-wide text-[var(--on-accent)] transition-colors duration-200 hover:bg-[var(--accent-dark)] sm:text-sm"
                >
                  {dict.hero.ctaProjects}
                </motion.a>
              </Magnetic>

              {profile.cvUrl ? (
                <motion.a
                  href={profile.cvUrl}
                  download
                  whileHover={springHover}
                  whileTap={springTap}
                  className="macos-pill inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-main)]"
                >
                  <PiDownloadSimpleBold aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dict.hero.downloadCv}</span>
                </motion.a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="macos-pill inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-muted)] opacity-85"
                >
                  <PiDownloadSimpleBold aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dict.hero.cvUnavailable}</span>
                </button>
              )}
            </div>
          </div>

          <div className="pointer-events-auto order-3 flex flex-col gap-2 pb-6 sm:order-3 sm:col-span-12 sm:flex-row sm:flex-wrap sm:justify-end sm:pb-8 lg:order-3 lg:col-span-3 lg:ml-auto lg:w-full lg:max-w-[232px] lg:flex-col lg:pb-10">
            <div data-hero-card className="sm:w-auto lg:w-full">
              <motion.a
                href="#projects"
                whileHover={springHover}
                whileTap={springTap}
                className="macos-pill group flex min-h-11 items-center justify-between gap-2.5 rounded-full px-3 py-1.5"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-tint)] text-[var(--accent-text)] transition-transform duration-300 group-hover:scale-105">
                    <PiFolderOpenBold aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs leading-tight">
                    <strong className="font-bold text-[var(--text-main)]">
                      {formatTemplate(dict.hero.widgetProjects, { count: projectCount })}
                    </strong>
                    <span className="text-[var(--text-muted)]">
                      {' · '}
                      {dict.hero.widgetProjectsMeta}
                    </span>
                  </span>
                </span>
                {hasSampleProjects && (
                  <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {dict.meta.sampleBadge}
                  </span>
                )}
              </motion.a>
            </div>

            <div data-hero-card className="sm:w-auto lg:w-full">
              <motion.a
                href="#certificates"
                whileHover={springHover}
                whileTap={springTap}
                className="macos-pill group flex min-h-11 items-center justify-between gap-2.5 rounded-full px-3 py-1.5"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-tint)] text-[var(--accent-text)] transition-transform duration-300 group-hover:scale-105">
                    <PiCertificateBold aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs leading-tight">
                    <strong className="font-bold text-[var(--text-main)]">
                      {formatTemplate(dict.hero.widgetCerts, { count: certCount })}
                    </strong>
                    <span className="text-[var(--text-muted)]">
                      {' · '}
                      {dict.hero.widgetCertsMeta}
                    </span>
                  </span>
                </span>
                {hasSampleCerts && (
                  <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {dict.meta.sampleBadge}
                  </span>
                )}
              </motion.a>
            </div>

            <div data-hero-card className="sm:w-auto lg:w-full">
              <motion.a
                href="#about"
                whileHover={springHover}
                whileTap={springTap}
                aria-label={dict.hero.widgetDockAria}
                className="macos-pill flex min-h-11 items-center justify-between gap-1.5 rounded-full px-3.5 py-1.5"
              >
                {HERO_DOCK_ICONS.map(({ key, label }) => (
                  <span
                    key={key}
                    title={label}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1.5 hover:scale-125 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    <TechIcon iconKey={key} className="h-3.5 w-3.5" />
                  </span>
                ))}
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[var(--border-card)] bg-[var(--bg-main)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2.5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[var(--text-muted)] sm:justify-start">
            <PiMapPinBold aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em]">
              {l(profile.location)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em]">
              {profile.available && (
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[var(--status-available)]"
                />
              )}
              <span>
                {profile.available ? dict.hero.availableText : dict.hero.unavailableText}
              </span>
            </span>
          </div>

          <a
            href="#about"
            className="inline-flex min-h-11 items-center gap-1.5 px-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
          >
            <span>{dict.hero.scrollHint}</span>
            <span aria-hidden="true" className="scroll-hint-arrow">
              ↓
            </span>
          </a>

          {socialEntries.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {socialEntries.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 px-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <span>{s.label}</span>
                  <PiArrowUpRightBold aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
