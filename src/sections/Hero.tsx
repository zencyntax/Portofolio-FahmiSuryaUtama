import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  PiCertificateBold,
  PiDownloadSimpleBold,
  PiFolderOpenBold,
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
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const wordParallaxRef = useRef<HTMLDivElement>(null);

  const projectCount = projects.length;
  const certCount = certificates.length;
  const hasSampleProjects = projects.some((p) => p.placeholder);
  const hasSampleCerts = certificates.some((c) => c.placeholder);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('[data-hero-portrait]', {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
        })
          .from(
            '[data-hero-stagger]',
            {
              y: 20,
              opacity: 0,
              stagger: 0.08,
              duration: 0.65,
              clearProps: 'transform,opacity',
            },
            '-=0.55',
          )
          .from(
            '[data-hero-card]',
            {
              y: 16,
              opacity: 0,
              stagger: 0.08,
              duration: 0.55,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          );

        gsap.to('[data-hero-word-scroll]', {
          y: -56,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const hero = sectionRef.current;
        const portraitEl = portraitParallaxRef.current;
        const wordEl = wordParallaxRef.current;
        if (!hero || !portraitEl || !wordEl) return;

        // Keep portrait grounded on Y so its bottom edge stays flush with the Hero floor.
        const movePortraitX = gsap.quickTo(portraitEl, 'x', { duration: 0.55, ease: 'power3.out' });
        const moveWordX = gsap.quickTo(wordEl, 'x', { duration: 0.7, ease: 'power3.out' });
        const moveWordY = gsap.quickTo(wordEl, 'y', { duration: 0.7, ease: 'power3.out' });

        const onMove = (e: MouseEvent) => {
          const rect = hero.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          movePortraitX(rx * 12);
          moveWordX(rx * -20);
          moveWordY(ry * -12);
        };

        const onLeave = () => {
          movePortraitX(0);
          moveWordX(0);
          moveWordY(0);
        };

        hero.addEventListener('mousemove', onMove);
        hero.addEventListener('mouseleave', onLeave);

        return () => {
          hero.removeEventListener('mousemove', onMove);
          hero.removeEventListener('mouseleave', onLeave);
        };
      });

      return () => mm.revert();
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
      className="hero-editorial-grid relative flex min-h-svh flex-col justify-end overflow-hidden pt-24 lg:pt-20"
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
          <span className="absolute bottom-10 left-4 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:left-6">
            +
          </span>
          <span className="absolute right-4 bottom-10 font-mono text-xs text-[var(--text-muted)] opacity-30 sm:right-6">
            +
          </span>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-2 pb-0 sm:px-6 lg:px-8">
        <div className="relative flex w-full flex-1 flex-col justify-between gap-4 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
          {/* Identity Block: centered above wordmark on mobile, bottom-left on desktop */}
          <div className="pointer-events-auto relative z-20 order-1 flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:pb-12 lg:text-left">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 hidden rounded-3xl bg-[var(--bg-main)]/80 blur-xl lg:block"
            />

            <p
              data-hero-stagger
              className="font-script text-2xl font-bold text-[var(--accent-text)] sm:text-3xl lg:text-[2.25rem]"
            >
              {dict.hero.greeting}
            </p>

            <h1
              data-hero-stagger
              className="mt-0.5 font-display text-[clamp(2.35rem,9.2vw,3.3rem)] leading-[0.94] uppercase tracking-tight text-[var(--text-main)] lg:text-[clamp(2.35rem,4.9vw,4.15rem)]"
            >
              <span className="block">{profile.firstName}</span>
              <span className="block">
                {profile.lastName}
                <span className="text-[var(--accent-text)]">.</span>
              </span>
            </h1>

            <p
              data-hero-stagger
              className="mt-2 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[var(--accent-text)] sm:text-xs"
            >
              {l(profile.role)}
            </p>

            <p
              data-hero-stagger
              className="mt-2 max-w-[300px] text-xs leading-relaxed text-[var(--text-muted)] sm:text-[0.84375rem]"
            >
              {l(profile.bio)}
            </p>

            {/* Mobile compact 5-icon tech pill */}
            <div data-hero-stagger className="mt-4 flex justify-center lg:hidden">
              <motion.a
                href="#about"
                whileTap={springTap}
                aria-label={dict.hero.widgetDockAria}
                className="macos-pill inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-1.5"
              >
                {HERO_DOCK_ICONS.map(({ key, label }) => (
                  <span
                    key={key}
                    title={label}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-main)]"
                  >
                    <TechIcon iconKey={key} className="h-3.5 w-3.5" />
                  </span>
                ))}
              </motion.a>
            </div>

            {/* Desktop CTA row */}
            <div data-hero-stagger className="mt-5 hidden flex-wrap items-center gap-2.5 lg:flex">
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

          {/* Giant SlotWordmark + Portrait Stage grouped tightly at bottom on mobile */}
          <div className="pointer-events-none order-2 mt-auto flex w-full flex-col items-center lg:contents">
            <div
              data-hero-word-stage
              className="pointer-events-none relative z-[5] flex justify-center lg:absolute lg:inset-x-0 lg:top-[35%] lg:-translate-y-1/2"
            >
              <div data-hero-word-scroll>
                <div ref={wordParallaxRef}>
                  <SlotWordmark
                    primaryWord={dict.hero.wordmarkPrimary}
                    secondaryWord={dict.hero.wordmarkSecondary}
                    toggleAriaLabel={dict.hero.wordmarkToggleAria}
                  />
                </div>
              </div>
            </div>

            {/* Portrait Stage: grounded 0px flush to Hero floor on both mobile and desktop */}
            <div
              data-hero-portrait-stage
              className="pointer-events-none relative z-10 -mt-16 flex w-full items-end justify-center self-end pb-0 sm:-mt-20 lg:order-2 lg:col-span-5 lg:mt-0"
            >
              {/* Mobile subtle side chips flanking shoulders on >= 370px */}
              <a
                href="#projects"
                data-hero-card
                className="macos-pill pointer-events-auto absolute top-[42%] left-2 z-20 hidden min-h-11 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[var(--text-main)] min-[370px]:inline-flex lg:hidden"
              >
                <PiFolderOpenBold aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>{formatTemplate(dict.hero.widgetProjects, { count: projectCount })}</span>
              </a>

              <a
                href="#certificates"
                data-hero-card
                className="macos-pill pointer-events-auto absolute top-[56%] right-2 z-20 hidden min-h-11 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[var(--text-main)] min-[370px]:inline-flex lg:hidden"
              >
                <PiCertificateBold aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>{formatTemplate(dict.hero.widgetCerts, { count: certCount })}</span>
              </a>

              <div ref={portraitParallaxRef} data-hero-portrait className="relative leading-none">
                <img
                  src={profile.portraitSrc}
                  alt={dict.hero.portraitAlt}
                  width={profile.portraitWidth}
                  height={profile.portraitHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="portrait-rim mx-auto block h-[min(56svh,475px)] w-auto max-w-full align-bottom object-contain sm:h-[min(58svh,515px)] lg:h-[min(72svh,600px)]"
                />
              </div>

            {/* Mobile floating glass action dock anchored cleanly at base of portrait */}
            <div
              data-hero-card
              className="macos-pill pointer-events-auto absolute bottom-4 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full p-1 lg:hidden"
            >
              <motion.a
                href="#projects"
                whileTap={springTap}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-bold whitespace-nowrap text-[var(--on-accent)]"
              >
                {dict.hero.ctaProjects}
              </motion.a>
              {profile.cvUrl ? (
                <motion.a
                  href={profile.cvUrl}
                  download
                  whileTap={springTap}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[var(--text-main)]"
                >
                  <PiDownloadSimpleBold aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dict.hero.downloadCv}</span>
                </motion.a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[var(--text-muted)] opacity-85"
                >
                  <PiDownloadSimpleBold aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{dict.hero.cvUnavailable}</span>
                </button>
              )}
            </div>
            </div>
          </div>

          {/* Desktop compact Apple-style pills bottom-right */}
          <div className="pointer-events-auto relative z-20 order-4 hidden flex-col gap-2 pb-12 lg:order-3 lg:col-span-3 lg:ml-auto lg:flex lg:w-full lg:max-w-[232px]">
            <div data-hero-card className="w-full">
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

            <div data-hero-card className="w-full">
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

            <div data-hero-card className="w-full">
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
    </section>
  );
}
