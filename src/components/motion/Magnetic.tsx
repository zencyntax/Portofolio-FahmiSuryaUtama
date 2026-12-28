import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strengthX?: number;
  strengthY?: number;
}

export function Magnetic({
  children,
  className = 'inline-flex',
  strengthX = 0.18,
  strengthY = 0.25,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * strengthX;
    const dy = (event.clientY - rect.top - rect.height / 2) * strengthY;
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${className}`}
    >
      {children}
    </div>
  );
}
