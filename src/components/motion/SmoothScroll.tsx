import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

let activeLenis: Lenis | null = null;

export function scrollToY(targetTop: number, immediate = false) {
  if (activeLenis && !immediate) {
    activeLenis.scrollTo(targetTop);
    return;
  }
  window.scrollTo({
    top: targetTop,
    behavior: immediate ? 'auto' : 'smooth',
  });
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    // Touch devices perform better with native momentum scrolling than synthetic wheel smoothing.
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !hasFinePointer) {
      activeLenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      if (document.documentElement.getAttribute('data-modal-open') === 'true') return;
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;
      event.preventDefault();
      lenis.scrollTo(dest, { offset: hash === '#home' ? 0 : -64 });
      history.pushState(null, '', hash);
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      activeLenis = null;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
