import { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

const INTERACTIVE_SELECTOR = 'a[href], button:not(:disabled), [data-cursor-big]';

export function DifferenceCursor() {
  const reduced = useReducedMotionPref();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !hasFinePointer) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let big = false;
    let rafId = 0;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const applyRingClasses = () => {
      ring.style.opacity = visible ? '1' : '0';
      dot.style.opacity = visible ? '1' : '0';
      if (big) {
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.marginLeft = '-30px';
        ring.style.marginTop = '-30px';
        ring.style.backgroundColor = '#ffffff';
      } else {
        ring.style.width = '34px';
        ring.style.height = '34px';
        ring.style.marginLeft = '-17px';
        ring.style.marginTop = '-17px';
        ring.style.backgroundColor = 'transparent';
      }
    };

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        applyRingClasses();
      }
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const onOver = (event: MouseEvent) => {
      const el = event.target as HTMLElement | null;
      const nextBig = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      if (nextBig !== big) {
        big = nextBig;
        applyRingClasses();
      }
    };

    const onLeave = () => {
      visible = false;
      applyRingClasses();
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      ring.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="diff-cursor pointer-events-none fixed top-0 left-0 z-[130] h-[34px] w-[34px] -mt-[17px] -ml-[17px] rounded-full border border-white opacity-0 mix-blend-difference transition-[width,height,margin,background-color,opacity] duration-300 ease-out"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="diff-cursor pointer-events-none fixed top-0 left-0 z-[131] h-1.5 w-1.5 -mt-[3px] -ml-[3px] rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-200"
      />
    </>
  );
}
