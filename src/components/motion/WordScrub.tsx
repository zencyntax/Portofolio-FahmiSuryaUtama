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
            opacity: 0.15,
            y: 10,
            filter: 'blur(5px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.45,
            stagger: 0.025,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
              fastScrollEnd: true,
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
        <span
          key={`${word}-${idx}`}
          data-scrub-word
          className={`inline-block will-change-[opacity,filter,transform] ${
            idx < words.length - 1 ? 'mr-[0.28em]' : ''
          }`}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
