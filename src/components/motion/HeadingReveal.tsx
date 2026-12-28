import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';

interface HeadingRevealProps {
  label: string;
  line1: string;
  line2: string;
  id?: string;
}

export function HeadingReveal({ label, line1, line2, id }: HeadingRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 86%',
            once: true,
          },
        });
        tl.from('[data-heading-label]', {
          opacity: 0,
          y: 10,
          duration: 0.35,
          ease: 'power2.out',
        }).from(
          '[data-heading-line]',
          {
            yPercent: 108,
            duration: 0.62,
            stagger: 0.09,
            ease: 'power3.out',
          },
          '-=0.15',
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <p
        data-heading-label
        className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]"
      >
        {label}
      </p>
      <h2
        id={id}
        className="mt-2.5 font-display text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[0.95] uppercase tracking-tight text-[var(--text-main)]"
      >
        <span className="block overflow-hidden pb-0.5">
          <span data-heading-line className="block">
            {line1}
          </span>
        </span>
        <span className="block overflow-hidden pb-0.5">
          <span data-heading-line className="block">
            {line2}
          </span>
        </span>
      </h2>
    </div>
  );
}
