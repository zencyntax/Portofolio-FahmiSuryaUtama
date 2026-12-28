import { useCallback, useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  PiBriefcaseBold,
  PiCalendarCheckBold,
  PiCaretRightBold,
  PiGraduationCapBold,
  PiUsersThreeBold,
} from 'react-icons/pi';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import type { ExperienceKind } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { HeadingReveal } from '../components/motion/HeadingReveal';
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

export function Experience() {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const manualLockUntil = useRef<number>(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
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
    const rightCard = cardRef.current;
    if (!stage || !node || !rightCard || window.innerWidth < 1024) return;

    const sr = stage.getBoundingClientRect();
    if (sr.width === 0 || sr.height === 0) return;

    const nr = node.getBoundingClientRect();
    const nx = nr.left - sr.left + nr.width / 2;
    const ny = nr.top - sr.top + nr.height / 2;
    const nodeRadius = nr.width / 2 + 8;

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
        d: `M ${x.toFixed(1)} ${y.toFixed(1)} H ${x1.toFixed(1)} C ${midX.toFixed(1)} ${y.toFixed(1)}, ${midX.toFixed(1)} ${ny.toFixed(1)}, ${ex.toFixed(1)} ${ny.toFixed(1)}`,
        x,
        y,
      });
    });

    const cr = rightCard.getBoundingClientRect();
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

  useEffect(() => {
    const id = window.requestAnimationFrame(computeCurves);
    window.addEventListener('resize', computeCurves, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', computeCurves);
    };
  }, [computeCurves, activeIdx, dict]);

  useEffect(() => {
    if (reduced || count <= 1) return;

    const onScroll = () => {
      const track = trackRef.current;
      if (!track || window.innerWidth < 1024) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      setScrollProgress(p);

      if (Date.now() > manualLockUntil.current) {
        const idx = Math.min(count - 1, Math.floor(p * count * 0.999));
        setActiveIdx(idx);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced, count]);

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
          style={{ height: `${count * 66 + 44}vh` }}
          className="relative hidden lg:block"
        >
          <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-20 pb-8">
            <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-8">
              <HeadingReveal
                id="experience-heading"
                label={dict.experience.sectionLabel}
                line1={dict.experience.headingLine1}
                line2={dict.experience.headingLine2}
              />
              <p className="max-w-xs text-right text-sm leading-relaxed text-[var(--text-muted)]">
                {dict.experience.subtitle}
              </p>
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
                        d={p.d}
                        fill="none"
                        stroke={i === 0 ? 'var(--accent)' : 'var(--border-control)'}
                        strokeOpacity={i === 0 ? 0.85 : 0.45}
                        strokeWidth={i === 0 ? 1.5 : 1.1}
                      />
                      <circle cx={p.x} cy={p.y} r="3" fill="var(--accent)" />
                    </g>
                  ))}
                  {curves.outPath && (
                    <g>
                      <path
                        d={curves.outPath.d}
                        fill="none"
                        stroke="var(--accent)"
                        strokeOpacity="0.9"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx={curves.outPath.x}
                        cy={curves.outPath.y}
                        r="3.4"
                        fill="var(--accent)"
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
                    className={`rounded-2xl border bg-[var(--bg-card)] px-4 py-3 shadow-lg transition-all duration-300 ${
                      item.highlight
                        ? 'border-[var(--accent)]'
                        : 'border-[var(--border-card)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                        {item.label}
                      </span>
                      {item.sample && <SampleBadge show />}
                    </div>
                    <p
                      className={`mt-1 text-sm leading-snug ${
                        idx === 0
                          ? 'font-bold text-[var(--text-main)]'
                          : item.highlight
                            ? 'font-semibold text-[var(--accent-text)]'
                            : 'text-[var(--text-main)]'
                      }`}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative z-10 col-span-3 flex items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <svg
                    aria-hidden="true"
                    viewBox="-64 -64 128 128"
                    style={{
                      transform: `rotate(${(scrollProgress * 150).toFixed(1)}deg)`,
                    }}
                    className="pointer-events-none absolute inset-0 h-full w-full"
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

                  <div
                    ref={nodeRef}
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
                  </div>
                </div>
              </div>

              <div className="relative z-10 col-span-4 pl-4">
                <div
                  ref={cardRef}
                  className="relative overflow-hidden rounded-3xl border border-[var(--border-control)] bg-[var(--bg-card)] p-6 shadow-2xl"
                >
                  {isOngoing && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 bg-[var(--accent)]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-text)]">
                      0{activeIdx + 1} / 0{count}
                    </span>
                    <span className="rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] px-3 py-0.5 font-mono text-[0.6875rem] text-[var(--text-muted)]">
                      {dict.experience.kinds[activeExp.kind]}
                    </span>
                  </div>

                  <div className="my-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-text)]">
                    <ActiveIcon aria-hidden="true" className="h-8 w-8" />
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-[var(--text-main)]">
                    {l(activeExp.org)}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {period}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-card)] pt-4">
                    <div className="flex items-center gap-1.5">
                      {experiences.map((exp, i) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => selectRole(i)}
                          aria-label={`0${i + 1}: ${l(exp.role)}`}
                          aria-pressed={i === activeIdx}
                          className="inline-flex min-h-11 min-w-7 items-center justify-center"
                        >
                          <span
                            className={`block h-2 rounded-full transition-all duration-300 ${
                              i === activeIdx
                                ? 'w-6 bg-[var(--accent)]'
                                : 'w-2 bg-[var(--border-control)]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label={dict.experience.nextRoleAria}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                    >
                      <PiCaretRightBold aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-7xl px-8">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-card)]">
                <div
                  style={{ width: `${(scrollProgress * 100).toFixed(1)}%` }}
                  className="h-full bg-[var(--accent)] transition-[width] duration-150"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 ${reduced ? '' : 'lg:hidden'}`}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <HeadingReveal
            id={reduced ? 'experience-heading' : undefined}
            label={dict.experience.sectionLabel}
            line1={dict.experience.headingLine1}
            line2={dict.experience.headingLine2}
          />
          <p className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:text-right sm:text-sm">
            {dict.experience.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {experiences.map((exp, idx) => {
            const Icon = KIND_ICONS[exp.kind];
            const selected = idx === activeIdx;
            return (
              <button
                key={exp.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectRole(idx)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                    : 'border-[var(--border-control)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span>0{idx + 1} · {dict.experience.kinds[exp.kind]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-3">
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
        </div>

        <div className="relative mt-4 space-y-2.5 border-l-2 border-[var(--border-card)] pl-4">
          {bubbleItems.map((item) => (
            <div
              key={item.label}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
