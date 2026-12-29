import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { profile } from '../data/profile';
import { skillGroups, toolkitItems } from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { WordScrub } from '../components/motion/WordScrub';
import { TechIcon } from '../components/ui/TechIcon';

const DIAL_TICKS = Array.from({ length: 72 }, (_, i) => i);

export function About() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const trackRef = useRef<HTMLDivElement>(null);
  const ringGroupRef = useRef<SVGGElement>(null);
  const tickRefs = useRef<(SVGLineElement | null)[]>([]);
  const spokeRefs = useRef<(SVGGElement | null)[]>([]);
  const iconOrbitRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const [mobileIdx, setMobileIdx] = useState<number>(0);

  const activeDesktopIdx = hoveredIdx ?? pinnedIdx;
  const activeDesktopTool =
    activeDesktopIdx !== null ? toolkitItems[activeDesktopIdx] : null;
  const activeMobileTool = toolkitItems[mobileIdx] ?? toolkitItems[0];

  const total = toolkitItems.length;

  useGSAP(
    () => {
      if (reduced) return;

      const applyDialFrame = (progress: number) => {
        const ringDeg = -32 + progress * 58;
        if (ringGroupRef.current) {
          ringGroupRef.current.setAttribute('transform', `rotate(${ringDeg.toFixed(2)})`);
        }

        const tickSweep = Math.min(1, progress / 0.68) * DIAL_TICKS.length;
        tickRefs.current.forEach((line, idx) => {
          if (!line) return;
          const vis = Math.min(1, Math.max(0, tickSweep - idx));
          const maxOp = idx % 6 === 0 ? 0.85 : 0.4;
          line.style.opacity = (0.08 + vis * maxOp).toFixed(3);
        });

        // Start with the first item emerging at top of section, then sweep all 13 clockwise on scroll.
        const nf = 1.2 + Math.min(1, progress / 0.72) * (total - 1.2);
        const orbitShiftRad = ((ringDeg + 32) * Math.PI) / 180 * 0.42;

        spokeRefs.current.forEach((spoke, idx) => {
          if (!spoke) return;
          const k = Math.min(1, Math.max(0, (nf - idx) * 1.4));
          spoke.style.opacity = k.toFixed(3);
        });

        iconOrbitRefs.current.forEach((wrap, idx) => {
          if (!wrap) return;
          const k = Math.min(1, Math.max(0, (nf - idx) * 1.45));
          const eased = 1 - Math.pow(1 - k, 3);
          const angle = (idx / total) * Math.PI * 2 + orbitShiftRad;
          const radiusPct = 42.5;
          const leftPct = 50 + Math.sin(angle) * radiusPct;
          const topPct = 50 - Math.cos(angle) * radiusPct;
          const scale = 0.48 + 0.52 * eased;

          wrap.style.left = `${leftPct.toFixed(2)}%`;
          wrap.style.top = `${topPct.toFixed(2)}%`;
          wrap.style.opacity = k.toFixed(3);
          wrap.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          wrap.style.pointerEvents = k > 0.35 ? 'auto' : 'none';
        });
      };

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        applyDialFrame(0);
        const st = ScrollTrigger.create({
          trigger: trackRef.current,
          start: 'top 25%',
          end: 'bottom bottom',
          scrub: 0.45,
          onUpdate: (self) => applyDialFrame(self.progress),
        });
        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: trackRef, dependencies: [reduced, total] },
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)]"
    >
      <div
        ref={trackRef}
        className={reduced ? 'py-20 lg:py-28' : 'relative lg:h-[230vh]'}
      >
        <div
          className={
            reduced
              ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'
              : 'lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden'
          }
        >
          <div className="mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-5">
                <HeadingReveal
                  id="about-heading"
                  line1={l(profile.aboutHeadingLine1)}
                  line2={l(profile.aboutHeadingLine2)}
                />

                <WordScrub
                  text={l(profile.aboutLead)}
                  className="mt-5 text-base font-bold leading-snug text-[var(--text-main)] sm:text-lg"
                />

                <div className="mt-4 space-y-3">
                  {profile.aboutBody.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={reduced ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 26,
                        delay: reduced ? 0 : idx * 0.06,
                      }}
                      className="text-sm leading-relaxed text-[var(--text-muted)]"
                    >
                      {l(paragraph)}
                    </motion.p>
                  ))}

                  <ul className="space-y-2.5 pt-2">
                    {skillGroups.map((group, idx) => (
                      <motion.li
                        key={group.id}
                        initial={reduced ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 26,
                          delay: reduced ? 0 : idx * 0.08,
                        }}
                        whileHover={
                          reduced
                            ? undefined
                            : { x: 5, transition: { type: 'spring', stiffness: 420, damping: 24 } }
                        }
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-3 transition-colors hover:border-[var(--accent)]"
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
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  role="region"
                  aria-label={dict.about.dialAriaLabel}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="relative mx-auto hidden aspect-square w-full max-w-[490px] items-center justify-center lg:flex"
                >
                  <svg
                    viewBox="-120 -120 240 240"
                    aria-hidden="true"
                    className="pointer-events-none h-full w-full overflow-visible"
                  >
                    <g ref={ringGroupRef}>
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
                            ref={(el) => {
                              tickRefs.current[tick] = el;
                            }}
                            x1={(Math.sin(angle) * r1).toFixed(2)}
                            y1={(-Math.cos(angle) * r1).toFixed(2)}
                            x2={(Math.sin(angle) * r2).toFixed(2)}
                            y2={(-Math.cos(angle) * r2).toFixed(2)}
                            stroke="var(--border-control)"
                            strokeOpacity={tick % 6 === 0 ? 0.85 : 0.4}
                            strokeWidth={tick % 6 === 0 ? 0.85 : 0.4}
                          />
                        );
                      })}

                      {toolkitItems.map((tool, idx) => {
                        const deg = (idx / total) * 360;
                        const isSelected = activeDesktopIdx === idx;
                        return (
                          <g
                            key={tool.id}
                            ref={(el) => {
                              spokeRefs.current[idx] = el;
                            }}
                            transform={`rotate(${deg.toFixed(2)})`}
                          >
                            <line
                              x1="0"
                              y1="-46"
                              x2="0"
                              y2="-74"
                              stroke={isSelected ? 'var(--accent)' : 'var(--border-card)'}
                              strokeWidth={isSelected ? 1.15 : 0.6}
                            />
                            <circle
                              cx="0"
                              cy="-88"
                              r={isSelected ? 2.8 : 1.7}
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
                      <div
                        key={tool.id}
                        ref={(el) => {
                          iconOrbitRefs.current[idx] = el;
                        }}
                        style={{
                          left: `${leftPct.toFixed(2)}%`,
                          top: `${topPct.toFixed(2)}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className="absolute will-change-[transform,opacity]"
                      >
                        <motion.button
                          type="button"
                          aria-pressed={pinnedIdx === idx}
                          aria-label={tool.name}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onFocus={() => setHoveredIdx(idx)}
                          onBlur={() => setHoveredIdx(null)}
                          onClick={() =>
                            setPinnedIdx((curr) => (curr === idx ? null : idx))
                          }
                          whileHover={
                            reduced
                              ? undefined
                              : {
                                  scale: 1.14,
                                  rotate: -4,
                                  transition: { type: 'spring', stiffness: 420, damping: 22 },
                                }
                          }
                          whileTap={reduced ? undefined : { scale: 0.94 }}
                          className={`group flex flex-col items-center gap-1 transition-opacity duration-250 ${
                            isDimmed ? 'opacity-30 grayscale' : 'opacity-100'
                          }`}
                        >
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-200 ${
                              isCurrent
                                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] shadow-lg'
                                : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] group-hover:border-[var(--accent)]'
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
                        </motion.button>
                      </div>
                    );
                  })}

                  <div
                    aria-live="polite"
                    className="pointer-events-none absolute inset-0 m-auto flex h-48 w-52 flex-col items-center justify-center px-3 text-center"
                  >
                    <AnimatePresence mode="wait">
                      {activeDesktopTool ? (
                        <motion.div
                          key={activeDesktopTool.id}
                          initial={reduced ? false : { opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.18 }}
                        >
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
                        </motion.div>
                      ) : (
                        <motion.div
                          key="default"
                          initial={reduced ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <p className="font-display text-2xl uppercase tracking-wide text-[var(--text-main)]">
                            {dict.about.dialCenterTitle}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {dict.about.dialCenterSub}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
                        <motion.button
                          key={tool.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setMobileIdx(idx)}
                          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ delay: reduced ? 0 : idx * 0.03, duration: 0.25 }}
                          whileTap={reduced ? undefined : { scale: 0.95 }}
                          className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-2xl border p-2.5 text-center transition-colors duration-200 ${
                            selected
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                              : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                          }`}
                        >
                          <TechIcon iconKey={tool.id} className="h-5 w-5" />
                          <span className="font-mono text-[0.6875rem] font-semibold">
                            {tool.name.replace(' CSS', '')}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <motion.div
                    key={activeMobileTool.id}
                    aria-live="polite"
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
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
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
