import { useEffect, useRef } from 'react';
import { PiArrowUpRightBold, PiCertificateBold } from 'react-icons/pi';
import type { Certificate } from '../../data/types';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface CertificateFolderProps {
  items: Certificate[];
  onSelect: (certId: string) => void;
}

const CLOSED_POSES = [
  { x: 22, y: 54, rot: -4 },
  { x: 0, y: 62, rot: 0 },
  { x: -22, y: 54, rot: 4 },
];

const OPEN_POSES = [
  { x: -46, y: -22, rot: -12 },
  { x: 0, y: -42, rot: 0 },
  { x: 46, y: -20, rot: 11 },
];

export function CertificateFolder({ items, onSelect }: CertificateFolderProps) {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const featured = items.slice(0, 3);

  useEffect(() => {
    if (reduced) return;

    let current = 0;
    let target = 0;
    let rafId = 0;

    const computeTarget = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - window.innerHeight * 0.52);
      const raw = Math.max(0, Math.min(1, 1 - dist / (window.innerHeight * 0.62)));
      target = raw * raw * (3 - 2 * raw);
    };

    const tick = () => {
      computeTarget();
      current += (target - current) * 0.12;
      const isCompact = window.innerWidth < 640;
      const spreadScale = isCompact ? 0.62 : 1;

      cardRefs.current.forEach((btn, idx) => {
        if (!btn) return;
        const c = CLOSED_POSES[idx] ?? CLOSED_POSES[1];
        const o = OPEN_POSES[idx] ?? OPEN_POSES[1];
        const x = (c.x + (o.x - c.x) * current) * spreadScale;
        const y = (c.y + (o.y - c.y) * current) * spreadScale;
        const rot = c.rot + (o.rot - c.rot) * current;
        btn.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reduced]);

  if (featured.length < 3) return null;

  return (
    <div
      ref={stageRef}
      className="mt-10 flex flex-col items-center rounded-3xl border border-[var(--border-card)] bg-[var(--bg-card)]/55 px-4 pt-14 pb-10 text-center sm:px-8 sm:pt-18 sm:pb-12"
    >
      <div className="group relative h-[250px] w-full max-w-[300px] sm:h-[320px] sm:max-w-[470px]">
        <div
          aria-hidden="true"
          className="folder-back-tab absolute inset-x-4 top-2 bottom-6 rounded-3xl border border-[var(--border-card)] bg-[var(--bg-subtle)]"
        />

        {featured.map((cert, idx) => {
          const posClass =
            idx === 0
              ? 'left-2 top-8 z-10'
              : idx === 1
                ? 'left-1/2 -ml-[74px] sm:-ml-[98px] top-5 z-[15]'
                : 'right-2 top-8 z-10';

          return (
            <button
              key={cert.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelect(cert.id)}
              style={
                reduced
                  ? {
                      transform: `translate3d(${OPEN_POSES[idx].x * 0.65}px, ${OPEN_POSES[idx].y * 0.65}px, 0) rotate(${OPEN_POSES[idx].rot}deg)`,
                    }
                  : undefined
              }
              className={`absolute ${posClass} flex h-[158px] w-[148px] flex-col justify-between rounded-2xl border border-[var(--border-control)] bg-[var(--bg-card)] p-3 text-left shadow-2xl transition-colors hover:border-[var(--accent)] sm:h-[206px] sm:w-[196px] sm:p-4`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {cert.year}
                </span>
              </div>

              <div className="my-auto">
                <PiCertificateBold
                  aria-hidden="true"
                  className="h-5 w-5 text-[var(--accent-text)] sm:h-6 sm:w-6"
                />
                <p className="mt-1.5 line-clamp-3 text-xs font-bold leading-snug text-[var(--text-main)] sm:text-sm">
                  {l(cert.title)}
                </p>
              </div>

              <span className="truncate font-mono text-[9.5px] text-[var(--text-muted)]">
                {l(cert.issuer)}
              </span>
            </button>
          );
        })}

        <div className="pointer-events-none absolute inset-x-3 bottom-0 z-20 flex h-[122px] flex-col justify-between rounded-3xl border border-[var(--border-control)] bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-subtle)] p-4 text-left shadow-2xl sm:inset-x-6 sm:h-[146px] sm:p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[var(--accent)] bg-[var(--accent-tint)] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-text)]">
              {dict.certificates.folderBadge}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              03 / 0{items.length}
            </span>
          </div>

          <p className="pr-14 font-display text-2xl uppercase tracking-wide text-[var(--text-main)] sm:text-3xl">
            {dict.certificates.folderTitle}
          </p>
        </div>

        <a
          href="#certificates-grid"
          aria-label={dict.certificates.folderJumpAria}
          className="absolute right-6 bottom-3.5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105 group-hover:rotate-45 sm:right-10 sm:bottom-4"
        >
          <PiArrowUpRightBold aria-hidden="true" className="h-5 w-5" />
        </a>
      </div>

      <p className="mt-5 max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
        {dict.certificates.folderSub}
      </p>
    </div>
  );
}
