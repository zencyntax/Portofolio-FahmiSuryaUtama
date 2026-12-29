import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { IconType } from 'react-icons';
import {
  PiBriefcaseBold,
  PiCalendarCheckBold,
  PiCaretRightBold,
  PiGraduationCapBold,
  PiUsersThreeBold,
} from 'react-icons/pi';
import { ScrollTrigger } from '../lib/gsap';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import type { ExperienceKind } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { HeadingReveal } from '../components/motion/HeadingReveal';
import { WordScrub } from '../components/motion/WordScrub';
import { SampleBadge } from '../components/ui/SampleBadge';

const KIND_ICONS: Record<ExperienceKind, IconType> = {
  asisten: PiGraduationCapBold,
  organisasi: PiUsersThreeBold,
  magang: PiBriefcaseBold,
  kepanitiaan: PiCalendarCheckBold,
};

interface CurveGeometry {
  width: number;
  height: number;
  inPaths: { d: string; x: number; y: number }[];
  outPath: { d: string; x: number; y: number } | null;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function Experience() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bubbleInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const inDotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const outPathRef = useRef<SVGPathElement>(null);
  const outDotRef = useRef<SVGCircleElement>(null);
  const centerWrapRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const deckInnerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const manualLockUntil = useRef<number>(0);
  const lastProgressRef = useRef<number>(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [curves, setCurves] = useState<CurveGeometry | null>(null);

  const count = experiences.length;
  const activeExp = experiences[activeIdx] ?? experiences[0];
  const ActiveIcon = KIND_ICONS[activeExp.kind];
  const isOngoing = !activeExp.end;

  const formatPeriod = (start: string, end?: string) =>
    end ? (end === start ? start : `${start} - ${end}`) : `${start} - ${dict.experience.present}`;

  const period = formatPeriod(activeExp.start, activeExp.end);

  const bubbleItems = [
    { label: dict.experience.fields.role, value: l(activeExp.role), sample: activeExp.placeholder },
    { label: dict.experience.fields.org, value: l(activeExp.org) },
    { label: dict.experience.fields.period, value: period },
    { label: dict.experience.fields.activity, value: l(activeExp.description) },
    {
      label: dict.experience.fields.status,
      value: `${dict.experience.kinds[activeExp.kind]} · ${
        isOngoing ? dict.experience.present : dict.experience.completed
      }`,
      highlight: isOngoing,
    },
  ];

  const computeCurves = useCallback(() => {
    const stage = stageRef.current;
    const node = nodeRef.current;
    const rightDeck = cardRef.current;
    if (!stage || !node || !rightDeck || window.innerWidth < 1024) return;

    const sr = stage.getBoundingClientRect();
    if (sr.width === 0 || sr.height === 0) return;

    const nr = node.getBoundingClientRect();
    const nx = nr.left - sr.left + nr.width / 2;
    const ny = nr.top - sr.top + nr.height / 2;
    const nodeRadius = nr.width / 2 + 8;

    // Draw each left cable OUTWARD from the portrait node toward its attribute box.
    const inPaths: { d: string; x: number; y: number }[] = [];
    bubbleRefs.current.forEach((b) => {
      if (!b) return;
      const br = b.getBoundingClientRect();
      const x = br.right - sr.left;
      const y = br.top - sr.top + br.height / 2;
      const ex = nx - nodeRadius;
      const x1 = x + 16;
      const midX = (x1 + ex) / 2;
      inPaths.push({
        d: `M ${ex.toFixed(1)} ${ny.toFixed(1)} C ${midX.toFixed(1)} ${ny.toFixed(1)}, ${midX.toFixed(1)} ${y.toFixed(1)}, ${x1.toFixed(1)} ${y.toFixed(1)} H ${x.toFixed(1)}`,
        x,
        y,
      });
    });

    const cr = rightDeck.getBoundingClientRect();
    const cx = cr.left - sr.left;
    const cy = cr.top - sr.top + cr.height / 2;
    const startOutX = nx + nodeRadius;
    const midOut = (startOutX + cx) / 2;
    const outPath = {
      d: `M ${startOutX.toFixed(1)} ${ny.toFixed(1)} C ${midOut.toFixed(1)} ${ny.toFixed(1)}, ${midOut.toFixed(1)} ${cy.toFixed(1)}, ${cx.toFixed(1)} ${cy.toFixed(1)}`,
      x: cx,
      y: cy,
    };

    setCurves({
      width: sr.width,
      height: sr.height,
      inPaths,
      outPath,
    });
  }, []);

  const applyStage = useCallback(
    (p: number) => {
      lastProgressRef.current = p;

      // Phase 0: Center portrait node & dashed rings appear first.
      const nodeT = easeOutCubic(clamp01(p / 0.08));
      if (centerWrapRef.current) {
        centerWrapRef.current.style.opacity = nodeT.toFixed(3);
        centerWrapRef.current.style.transform = `scale(${(0.72 + 0.28 * nodeT).toFixed(3)})`;
      }

      // Phase 1: 5 left cables draw outward from portrait while 5 boxes rise from below one by one.
      for (let i = 0; i < 5; i += 1) {
        const bStart = 0.04 + i * 0.046;
        const raw = clamp01((p - bStart) / 0.075);
        const cableT = easeOutCubic(clamp01(raw / 0.85));
        const dotT = clamp01((raw - 0.62) / 0.38);
        const boxT = easeOutCubic(raw);

        const pathEl = inPathRefs.current[i];
        if (pathEl) {
          pathEl.style.strokeDashoffset = (1 - cableT).toFixed(4);
          pathEl.style.opacity = raw > 0.01 ? '1' : '0';
        }
        const dotEl = inDotRefs.current[i];
        if (dotEl) {
          dotEl.style.opacity = dotT.toFixed(3);
        }
        const innerEl = bubbleInnerRefs.current[i];
        if (innerEl) {
          innerEl.style.opacity = boxT.toFixed(3);
          innerEl.style.transform = `translate3d(0, ${((1 - boxT) * 44).toFixed(1)}px, 0) scale(${(0.94 + 0.06 * boxT).toFixed(3)})`;
        }
      }

      // Phase 2: Right cable draws outward from portrait and 3D card deck rises in from below.
      const rRaw = clamp01((p - 0.27) / 0.12);
      const rCableT = easeOutCubic(clamp01(rRaw / 0.78));
      const rDotT = clamp01((rRaw - 0.58) / 0.42);
      const deckT = easeOutCubic(clamp01((rRaw - 0.15) / 0.85));

      if (outPathRef.current) {
        outPathRef.current.style.strokeDashoffset = (1 - rCableT).toFixed(4);
        outPathRef.current.style.opacity = rRaw > 0.01 ? '1' : '0';
      }
      if (outDotRef.current) {
        outDotRef.current.style.opacity = rDotT.toFixed(3);
      }
      if (deckInnerRef.current) {
        deckInnerRef.current.style.opacity = deckT.toFixed(3);
        deckInnerRef.current.style.transform = `translate3d(0, ${((1 - deckT) * 64).toFixed(1)}px, 0) scale(${(0.9 + 0.1 * deckT).toFixed(3)}) rotate(${((1 - deckT) * 2.5).toFixed(2)}deg)`;
        deckInnerRef.current.style.pointerEvents = deckT > 0.4 ? 'auto' : 'none';
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${(p * 200).toFixed(1)}deg)`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, p).toFixed(3)})`;
      }

      // Phase 3: Cycle roles 01..04 on the 3D deck after assembly completes.
      if (Date.now() > manualLockUntil.current && count > 1) {
        const roleP = clamp01((p - 0.39) / 0.61);
        const nextIdx = Math.min(count - 1, Math.floor(roleP * count * 0.999));
        setActiveIdx((curr) => (curr === nextIdx ? curr : nextIdx));
      }
    },
    [count],
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(computeCurves);
    window.addEventListener('resize', computeCurves, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', computeCurves);
    };
  }, [computeCurves, activeIdx, dict]);

  useEffect(() => {
    if (!reduced && curves) {
      applyStage(lastProgressRef.current);
    }
  }, [curves, reduced, applyStage]);

  useEffect(() => {
    if (reduced || count <= 1) return;
    const track = trackRef.current;
    if (!track) return;

    applyStage(0);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top 28%',
      end: 'bottom bottom',
      scrub: 0.4,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (window.innerWidth < 1024) return;
        applyStage(self.progress);
      },
    });

    return () => trigger.kill();
  }, [reduced, count, applyStage]);

  const stepNext = () => {
    manualLockUntil.current = Date.now() + 2600;
    setActiveIdx((curr) => (curr + 1) % count);
  };

  const selectRole = (idx: number) => {
    manualLockUntil.current = Date.now() + 2600;
    setActiveIdx(idx);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--border-card)] bg-[var(--bg-main)]"
    >
      {!reduced && (
        <div
          ref={trackRef}
          style={{ height: `${count * 72 + 110}vh` }}
          className="relative hidden lg:block"
        >
          <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-24 pb-8">
            <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-8">
              <HeadingReveal
                id="experience-heading"
                line1={dict.experience.headingLine1}
                line2={dict.experience.headingLine2}
              />
              <WordScrub
                text={dict.experience.subtitle}
                className="max-w-xs text-right text-sm leading-relaxed text-[var(--text-muted)]"
              />
            </div>

            <div
              ref={stageRef}
              className="relative mx-auto my-auto grid w-full max-w-7xl grid-cols-12 items-center gap-6 px-8 py-4"
            >
              {curves && (
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${curves.width} ${curves.height}`}
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  {curves.inPaths.map((p, i) => (
                    <g key={i}>
                      <path
                        ref={(el) => {
                          inPathRefs.current[i] = el;
                        }}
                        data-exp-cable={i}
                        d={p.d}
                        pathLength={1}
                        strokeDasharray={1}
                        strokeDashoffset={1}
                        fill="none"
                        stroke={i === 0 ? 'var(--accent)' : 'var(--border-control)'}
                        strokeOpacity={i === 0 ? 0.85 : 0.45}
                        strokeWidth={i === 0 ? 1.5 : 1.1}
                      />
                      <circle
                        ref={(el) => {
                          inDotRefs.current[i] = el;
                        }}
                        cx={p.x}
                        cy={p.y}
                        r="3.2"
                        fill="var(--accent)"
                        style={{ opacity: 0 }}
                      />
                    </g>
                  ))}
                  {curves.outPath && (
                    <g>
                      <path
                        ref={outPathRef}
                        data-exp-cable="out"
                        d={curves.outPath.d}
                        pathLength={1}
                        strokeDasharray={1}
                        strokeDashoffset={1}
                        fill="none"
                        stroke="var(--accent)"
                        strokeOpacity="0.9"
                        strokeWidth="1.6"
                      />
                      <circle
                        ref={outDotRef}
                        cx={curves.outPath.x}
                        cy={curves.outPath.y}
                        r="3.4"
                        fill="var(--accent)"
                        style={{ opacity: 0 }}
                      />
                    </g>
                  )}
                </svg>
              )}

              <div className="relative z-10 col-span-5 space-y-2.5 pr-4">
                {bubbleItems.map((item, idx) => (
                  <div
                    key={item.label}
                    ref={(el) => {
                      bubbleRefs.current[idx] = el;
                    }}
                    data-exp-slot={idx}
                  >
                    <div
                      ref={(el) => {
                        bubbleInnerRefs.current[idx] = el;
                      }}
                      data-exp-box={idx}
                      className="will-change-transform"
                    >
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className={`rounded-2xl border bg-[var(--bg-card)] px-4 py-3 shadow-lg transition-colors duration-200 ${
                          item.highlight
                            ? 'border-[var(--accent)]'
                            : 'border-[var(--border-card)] hover:border-[var(--border-control)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                            {item.label}
                          </span>
                          {item.sample && <SampleBadge show />}
                        </div>
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={`${activeIdx}-${item.label}`}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className={`mt-1 text-sm leading-snug ${
                              idx === 0
                                ? 'font-bold text-[var(--text-main)]'
                                : item.highlight
                                  ? 'font-semibold text-[var(--accent-text)]'
                                  : 'text-[var(--text-main)]'
                            }`}
                          >
                            {item.value}
                          </motion.p>
                        </AnimatePresence>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative z-10 col-span-3 flex items-center justify-center">
                <div
                  ref={centerWrapRef}
                  data-exp-center="true"
                  className="relative flex h-36 w-36 items-center justify-center will-change-transform"
                >
                  <svg
                    ref={ringRef}
                    aria-hidden="true"
                    viewBox="-64 -64 128 128"
                    className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="58"
                      fill="none"
                      stroke="var(--border-control)"
                      strokeDasharray="3 5"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="50"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.45"
                      strokeDasharray="2 6"
                      strokeWidth="1"
                    />
                  </svg>

                  <motion.div
                    ref={nodeRef}
                    whileHover={{ scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                    className="h-24 w-24 overflow-hidden rounded-full border-2 border-[var(--accent)] bg-[var(--bg-card)] shadow-2xl"
                  >
                    <img
                      src={profile.portraitSrc}
                      alt={dict.hero.portraitAlt}
                      width={profile.portraitWidth}
                      height={profile.portraitHeight}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </motion.div>
                </div>
              </div>

              {/* 3D Stacked Activity Card Deck: rises in from below after right cable connects */}
              <div className="relative z-10 col-span-4 pl-4 pr-10">
                <div
                  ref={cardRef}
                  data-experience-deck="true"
                  className="relative h-[338px] w-full max-w-[348px]"
                >
                  <div
                    ref={deckInnerRef}
                    data-exp-deck-entrance="true"
                    className="relative h-full w-full will-change-transform"
                  >
                    {experiences.map((exp, idx) => {
                      const rel = (idx - activeIdx + count) % count;
                      const isFront = rel === 0;
                      const ExpIcon = KIND_ICONS[exp.kind];
                      const expOngoing = !exp.end;
                      const expPeriod = formatPeriod(exp.start, exp.end);

                      const layerOpacity =
                        rel === 0 ? 1 : rel === 1 ? 0.62 : rel === 2 ? 0.34 : 0.16;

                      return (
                        <motion.article
                          key={exp.id}
                          data-deck-card={idx}
                          data-stack-rel={rel}
                          aria-hidden={!isFront}
                          onClick={!isFront ? () => selectRole(idx) : undefined}
                          initial={false}
                          animate={{
                            x: rel * 16,
                            y: -rel * 13,
                            rotate: rel * 3.8,
                            scale: 1 - rel * 0.055,
                            opacity: layerOpacity,
                          }}
                          whileHover={
                            isFront
                              ? {
                                  y: -4,
                                  transition: { type: 'spring', stiffness: 360, damping: 24 },
                                }
                              : undefined
                          }
                          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                          style={{
                            zIndex: 30 - rel,
                            transformOrigin: 'center bottom',
                          }}
                          className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border bg-[var(--bg-card)] p-6 shadow-2xl ${
                            isFront
                              ? 'border-[var(--border-control)]'
                              : 'cursor-pointer border-[var(--border-card)]'
                          }`}
                        >
                          {expOngoing && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-0 left-0 w-1 bg-[var(--accent)]"
                            />
                          )}

                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-text)]">
                              0{idx + 1} / 0{count}
                            </span>
                            <span className="rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] px-3 py-0.5 font-mono text-[0.6875rem] text-[var(--text-muted)]">
                              {dict.experience.kinds[exp.kind]}
                            </span>
                          </div>

                          <div className="my-auto py-3">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                              <ExpIcon aria-hidden="true" className="h-7 w-7" />
                            </div>

                            <h3 className="text-lg font-bold leading-snug text-[var(--text-main)]">
                              {l(exp.role)}
                            </h3>
                            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                              {l(exp.org)}
                            </p>
                            <p className="mt-1.5 font-mono text-[0.7rem] text-[var(--accent-text)]">
                              {expPeriod}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-card)] pt-3.5">
                            <div className="flex items-center gap-1.5">
                              {experiences.map((dotExp, dotIdx) => (
                                <button
                                  key={dotExp.id}
                                  type="button"
                                  tabIndex={isFront ? 0 : -1}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    selectRole(dotIdx);
                                  }}
                                  aria-label={`0${dotIdx + 1}: ${l(dotExp.role)}`}
                                  aria-pressed={dotIdx === activeIdx}
                                  className="inline-flex min-h-11 min-w-7 items-center justify-center"
                                >
                                  <span
                                    className={`block h-2 rounded-full transition-all duration-300 ${
                                      dotIdx === activeIdx
                                        ? 'w-6 bg-[var(--accent)]'
                                        : 'w-2 bg-[var(--border-control)]'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>

                            <motion.button
                              type="button"
                              tabIndex={isFront ? 0 : -1}
                              onClick={(e) => {
                                e.stopPropagation();
                                stepNext();
                              }}
                              aria-label={dict.experience.nextRoleAria}
                              whileHover={{ scale: 1.08 }}
                              whileTap={{ scale: 0.92 }}
                              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                            >
                              <PiCaretRightBold aria-hidden="true" className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-7xl px-8">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-card)]">
                <div
                  ref={progressBarRef}
                  style={{ transform: 'scaleX(0.04)', transformOrigin: 'left center' }}
                  className="h-full w-full bg-[var(--accent)] will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-20 ${reduced ? '' : 'lg:hidden'}`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <HeadingReveal
            id={reduced ? 'experience-heading' : undefined}
            line1={dict.experience.headingLine1}
            line2={dict.experience.headingLine2}
          />
          <WordScrub
            text={dict.experience.subtitle}
            className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:text-right sm:text-sm"
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {experiences.map((exp, idx) => {
            const Icon = KIND_ICONS[exp.kind];
            const selected = idx === activeIdx;
            return (
              <motion.button
                key={exp.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectRole(idx)}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span>
                  0{idx + 1} · {dict.experience.kinds[exp.kind]}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="mt-6 flex items-center gap-3"
        >
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent)] bg-[var(--bg-card)]">
            <img
              src={profile.portraitSrc}
              alt={dict.hero.portraitAlt}
              width={profile.portraitWidth}
              height={profile.portraitHeight}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="h-[1px] flex-1 border-t border-dashed border-[var(--border-control)]"
          />
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
            <ActiveIcon aria-hidden="true" className="h-6 w-6" />
          </div>
        </motion.div>

        <div className="relative mt-4 space-y-2.5 border-l-2 border-[var(--border-card)] pl-4">
          {bubbleItems.map((item, idx) => (
            <motion.div
              key={`${activeIdx}-${item.label}`}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26, delay: idx * 0.05 }}
              className={`relative rounded-2xl border bg-[var(--bg-card)] p-4 ${
                item.highlight ? 'border-[var(--accent)]' : 'border-[var(--border-card)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {item.label}
                </span>
                {item.sample && <SampleBadge show />}
              </div>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--text-main)]">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
