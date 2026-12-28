import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';

interface WordScrubProps {
  text: string;
  className?: string;
}

export function WordScrub({ text, className = '' }: WordScrubProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.trim().split(/\s+/);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const spans = containerRef.current?.querySelectorAll<HTMLElement>('[data-scrub-word]');
        if (!spans || spans.length === 0) return;

        gsap.fromTo(
          spans,
          {
            opacity: 0.18,
            y: 11,
            filter: 'blur(6px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.045,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              end: 'top 52%',
              scrub: 0.45,
            },
          },
        );
      });
    },
    { scope: containerRef, dependencies: [text] },
  );

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline">
          <span
            data-scrub-word
            className="inline-block will-change-[opacity,filter,transform]"
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
