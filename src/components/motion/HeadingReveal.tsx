import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';

interface HeadingRevealProps {
  line1: string;
  line2: string;
  id?: string;
}

export function HeadingReveal({ line1, line2, id }: HeadingRevealProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-heading-word]',
          { yPercent: 105, opacity: 0, rotate: 2.5 },
          {
            yPercent: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          },
        );
      });
    },
    { scope: rootRef, dependencies: [line1, line2] },
  );

  const renderLine = (line: string, lineKey: string) => {
    const words = line.trim().split(/\s+/);
    return (
      <span className="block">
        {words.map((word, idx) => (
          <span
            key={`${lineKey}-${idx}`}
            className={`inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-bottom ${
              idx < words.length - 1 ? 'mr-[0.22em]' : ''
            }`}
          >
            <span data-heading-word className="inline-block origin-bottom-left will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </span>
    );
  };

  return (
    <h2
      ref={rootRef}
      id={id}
      className="font-display text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[0.98] uppercase tracking-tight text-[var(--text-main)]"
    >
      {renderLine(line1, 'l1')}
      {renderLine(line2, 'l2')}
    </h2>
  );
}
