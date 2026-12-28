import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/gsap';
import { profile } from '../data/profile';
import { skillGroups, toolkitItems } from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { Reveal } from '../components/motion/Reveal';
import { WordScrub } from '../components/motion/WordScrub';
import { TechIcon } from '../components/ui/TechIcon';

const DIAL_TICKS = Array.from({ length: 72 }, (_, i) => i);

export function About() {
  const { dict, l } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const [mobileIdx, setMobileIdx] = useState<number>(0);

  const activeDesktopIdx = hoveredIdx ?? pinnedIdx;
  const activeDesktopTool =
    activeDesktopIdx !== null ? toolkitItems[activeDesktopIdx] : null;
  const activeMobileTool = toolkitItems[mobileIdx] ?? toolkitItems[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        gsap.fromTo(
          '[data-dial-ring]',
          { rotate: -14, transformOrigin: '50% 50%' },
          {
            rotate: 22,
            transformOrigin: '50% 50%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  const total = toolkitItems.length;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <HeadingReveal
              id="about-heading"
              label={dict.about.sectionLabel}
              line1={l(profile.aboutHeadingLine1)}
              line2={l(profile.aboutHeadingLine2)}
            />

            <WordScrub
              text={l(profile.aboutLead)}
              className="mt-5 text-base font-bold leading-snug text-[var(--text-main)] sm:text-lg"
            />

            <Reveal className="mt-4 space-y-3.5">
              {profile.aboutBody.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-[var(--text-muted)]"
                >
                  {l(paragraph)}
                </p>
              ))}

              <div className="pt-3">
                <ul className="space-y-2.5">
                  {skillGroups.map((group) => (
                    <li
                      key={group.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[var(--text-main)]">
                          {l(group.title)}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {group.items.map((i) => i.name).join(' · ')}
                        </p>
                      </div>
                      {group.featured && (
                        <span className="shrink-0 rounded-full border border-[var(--accent)] bg-[var(--accent-tint)] px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold text-[var(--accent-text)]">
                          {dict.about.focusBadge}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div
              role="region"
              aria-label={dict.about.dialAriaLabel}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative mx-auto hidden aspect-square w-full max-w-[500px] items-center justify-center lg:flex"
            >
              <svg
                viewBox="-120 -120 240 240"
                aria-hidden="true"
                className="pointer-events-none h-full w-full overflow-visible"
              >
                <g data-dial-ring>
                  <circle
                    cx="0"
                    cy="0"
                    r="76"
                    fill="none"
                    stroke="var(--border-card)"
                    strokeWidth="0.6"
                    strokeDasharray="2 3"
                  />
                  {DIAL_TICKS.map((tick) => {
                    const angle = (tick / DIAL_TICKS.length) * Math.PI * 2;
                    const r1 = tick % 6 === 0 ? 78 : 80;
                    const r2 = 83.5;
                    return (
                      <line
                        key={tick}
                        x1={(Math.sin(angle) * r1).toFixed(2)}
                        y1={(-Math.cos(angle) * r1).toFixed(2)}
                        x2={(Math.sin(angle) * r2).toFixed(2)}
                        y2={(-Math.cos(angle) * r2).toFixed(2)}
                        stroke="var(--border-control)"
                        strokeOpacity={tick % 6 === 0 ? 0.8 : 0.38}
                        strokeWidth={tick % 6 === 0 ? 0.8 : 0.4}
                      />
                    );
                  })}

                  {toolkitItems.map((tool, idx) => {
                    const deg = (idx / total) * 360;
                    const isSelected = activeDesktopIdx === idx;
                    return (
                      <g key={tool.id} transform={`rotate(${deg.toFixed(2)})`}>
                        <line
                          x1="0"
                          y1="-46"
                          x2="0"
                          y2="-74"
                          stroke={isSelected ? 'var(--accent)' : 'var(--border-card)'}
                          strokeWidth={isSelected ? 1.1 : 0.55}
                        />
                        <circle
                          cx="0"
                          cy="-88"
                          r={isSelected ? 2.6 : 1.6}
                          fill={isSelected ? 'var(--accent)' : 'var(--border-control)'}
                        />
                      </g>
                    );
                  })}
                </g>
              </svg>

              {toolkitItems.map((tool, idx) => {
                const angle = (idx / total) * Math.PI * 2;
                const radiusPct = 42.5;
                const leftPct = 50 + Math.sin(angle) * radiusPct;
                const topPct = 50 - Math.cos(angle) * radiusPct;
                const isCurrent = activeDesktopIdx === idx;
                const isDimmed = activeDesktopIdx !== null && !isCurrent;

                return (
                  <button
                    key={tool.id}
                    type="button"
                    aria-pressed={pinnedIdx === idx}
                    aria-label={tool.name}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    onClick={() =>
                      setPinnedIdx((curr) => (curr === idx ? null : idx))
                    }
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      top: `${topPct.toFixed(2)}%`,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                      isDimmed ? 'opacity-30 grayscale' : 'opacity-100'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 ease-[cubic-bezier(0.3,0.7,0.2,1)] ${
                        isCurrent
                          ? 'scale-115 -rotate-3 border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] shadow-lg'
                          : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] group-hover:scale-110 group-hover:-rotate-3 group-hover:border-[var(--accent)]'
                      }`}
                    >
                      <TechIcon iconKey={tool.id} className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-1.5 font-mono text-[0.6875rem] font-semibold transition-colors ${
                        isCurrent
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tool.name.replace(' CSS', '')}
                    </span>
                  </button>
                );
              })}

              <div
                aria-live="polite"
                className="pointer-events-none absolute inset-0 m-auto flex h-48 w-52 flex-col items-center justify-center px-3 text-center"
              >
                {activeDesktopTool ? (
                  <div className="transition-all duration-200">
                    <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                      <TechIcon iconKey={activeDesktopTool.id} className="h-5 w-5" />
                    </span>
                    <p className="mt-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                      {l(activeDesktopTool.category)}
                    </p>
                    <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-[var(--text-main)]">
                      {activeDesktopTool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {l(activeDesktopTool.usage)}
                    </p>
                  </div>
                ) : (
                  <div className="transition-all duration-200">
                    <p className="font-display text-2xl uppercase tracking-wide text-[var(--text-main)]">
                      {dict.about.dialCenterTitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {dict.about.dialCenterSub}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:hidden">
              <div
                role="group"
                aria-label={dict.about.dialAriaLabel}
                className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
              >
                {toolkitItems.map((tool, idx) => {
                  const selected = mobileIdx === idx;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setMobileIdx(idx)}
                      className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-2xl border p-2.5 text-center transition-all duration-200 ${
                        selected
                          ? 'scale-[1.02] border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <TechIcon iconKey={tool.id} className="h-5 w-5" />
                      <span className="font-mono text-[0.6875rem] font-semibold">
                        {tool.name.replace(' CSS', '')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-4 flex items-start gap-3.5 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                  <TechIcon iconKey={activeMobileTool.id} className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
                    {l(activeMobileTool.category)}
                  </span>
                  <h3 className="text-base font-bold text-[var(--text-main)]">
                    {activeMobileTool.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {l(activeMobileTool.usage)}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
