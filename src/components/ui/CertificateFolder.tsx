import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { PiArrowUpRightBold, PiCertificateBold } from 'react-icons/pi';
import type { Certificate } from '../../data/types';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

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
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const featured = items.slice(0, 3);

  useEffect(() => {
    if (reduced) return;
    const stage = stageRef.current;
    if (!stage) return;

    const applyProgress = (progress: number) => {
      const eased = progress * progress * (3 - 2 * progress);
      const spreadScale = window.innerWidth < 640 ? 0.62 : 1;

      slotRefs.current.forEach((slot, idx) => {
        if (!slot) return;
        const c = CLOSED_POSES[idx] ?? CLOSED_POSES[1];
        const o = OPEN_POSES[idx] ?? OPEN_POSES[1];
        const x = (c.x + (o.x - c.x) * eased) * spreadScale;
        const y = (c.y + (o.y - c.y) * eased) * spreadScale;
        const rot = c.rot + (o.rot - c.rot) * eased;
        slot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });
    };

    applyProgress(0);

    const trigger = ScrollTrigger.create({
      trigger: stage,
      start: 'top 90%',
      end: 'center 52%',
      scrub: 0.55,
      onUpdate: (self) => applyProgress(self.progress),
    });

    return () => trigger.kill();
  }, [reduced]);

  if (featured.length < 3) return null;

  return (
    <motion.div
      ref={stageRef}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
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
            <div
              key={cert.id}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              style={
                reduced
                  ? {
                      transform: `translate3d(${OPEN_POSES[idx].x * 0.65}px, ${OPEN_POSES[idx].y * 0.65}px, 0) rotate(${OPEN_POSES[idx].rot}deg)`,
                    }
                  : undefined
              }
              className={`absolute ${posClass} will-change-transform`}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(cert.id)}
                whileHover={reduced ? undefined : { y: -8, scale: 1.03 }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="flex h-[158px] w-[148px] flex-col justify-between rounded-2xl border border-[var(--border-control)] bg-[var(--bg-card)] p-3 text-left shadow-2xl transition-colors hover:border-[var(--accent)] sm:h-[206px] sm:w-[196px] sm:p-4"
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
              </motion.button>
            </div>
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

        <motion.a
          href="#certificates-grid"
          aria-label={dict.certificates.folderJumpAria}
          whileHover={reduced ? undefined : { scale: 1.1, rotate: 45 }}
          whileTap={reduced ? undefined : { scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          className="absolute right-6 bottom-3.5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg sm:right-10 sm:bottom-4"
        >
          <PiArrowUpRightBold aria-hidden="true" className="h-5 w-5" />
        </motion.a>
      </div>

      <p className="mt-5 max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
        {dict.certificates.folderSub}
      </p>
    </motion.div>
  );
}
