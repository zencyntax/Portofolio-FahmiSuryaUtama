import { useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { PiEyeBold } from 'react-icons/pi';
import type { Certificate } from '../../data/types';
import { useLanguage } from '../../i18n/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { CertPreview } from './CertPreview';
import { SampleBadge } from './SampleBadge';

interface CertificateCardProps {
  cert: Certificate;
  onOpen: (id: string) => void;
}

export function CertificateCard({ cert, onOpen }: CertificateCardProps) {
  const { dict, l } = useLanguage();
  const reduced = useReducedMotionPref();
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 22 });
  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, rgba(217, 35, 35, 0.14), transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 11);
    rawRotateX.set((0.5 - py) * 11);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={
        reduced
          ? undefined
          : {
              y: -8,
              scale: 1.02,
              transition: { type: 'spring', stiffness: 340, damping: 22 },
            }
      }
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
      }
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3.5 transition-[border-color,box-shadow] duration-250 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_-14px_rgba(217,35,35,0.28)]"
    >
      {!reduced && (
        <motion.span
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      <div className="relative z-10">
        <CertPreview
          image={cert.image}
          title={l(cert.title)}
          issuer={l(cert.issuer)}
          year={cert.year}
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
            {dict.certificates.filters[cert.category]} · {cert.year}
          </span>
          <SampleBadge show={cert.placeholder} />
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-[0.95rem] font-bold leading-snug text-[var(--text-main)]">
          {l(cert.title)}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
          {l(cert.issuer)}
        </p>
      </div>

      <div className="relative z-10 mt-3 border-t border-[var(--border-card)] pt-2.5">
        <motion.button
          type="button"
          onClick={() => onOpen(cert.id)}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-control)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-main)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on-accent)]"
        >
          <PiEyeBold
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
          />
          <span>{dict.certificates.previewCta}</span>
        </motion.button>
      </div>
    </motion.article>
  );
}
