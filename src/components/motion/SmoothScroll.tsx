import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { NAV_JUMP_EVENT, isSectionId } from '../../hooks/useActiveSection';

let activeLenis: Lenis | null = null;

export function scrollToY(targetTop: number, immediate = false) {
  if (activeLenis && !immediate) {
    activeLenis.scrollTo(targetTop, { duration: 1.1 });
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

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      activeLenis = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    let refreshTimer: number | undefined;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    const ro = new ResizeObserver(scheduleRefresh);
    ro.observe(document.body);
    window.addEventListener('resize', scheduleRefresh, { passive: true });

    const onAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const id = hash.slice(1);
      const dest = document.getElementById(id);
      if (!dest) return;

      event.preventDefault();
      if (isSectionId(id)) {
        window.dispatchEvent(new CustomEvent(NAV_JUMP_EVENT, { detail: id }));
      }

      // Land on the section's top edge. For long jumps across sticky tracks, skip past
      // intermediate sticky stages first, then glide smoothly over the final 260px.
      const currentY = window.scrollY;
      const targetTop = Math.max(0, dest.getBoundingClientRect().top + currentY);
      const dist = Math.abs(targetTop - currentY);
      const isLongJump = dist > window.innerHeight * 1.5;

      if (reducedMotion) {
        window.scrollTo({ top: targetTop, behavior: 'auto' });
      } else if (isLongJump) {
        const direction = targetTop > currentY ? 1 : -1;
        const approachY = Math.max(0, targetTop - direction * 260);
        if (activeLenis) {
          activeLenis.scrollTo(approachY, { immediate: true, force: true });
          window.setTimeout(() => {
            activeLenis?.scrollTo(targetTop, {
              duration: 0.52,
              force: true,
              lock: true,
              easing: (t: number) => 1 - Math.pow(1 - t, 3),
            });
          }, 16);
        } else {
          window.scrollTo({ top: approachY, behavior: 'auto' });
          window.setTimeout(() => {
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
          }, 16);
        }
      } else if (activeLenis) {
        activeLenis.scrollTo(targetTop, { duration: 0.85, force: true });
      } else {
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      history.pushState(null, '', hash);

      if (!isSectionId(id)) {
        if (!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex', '-1');
        dest.focus({ preventScroll: true });
      }
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      window.removeEventListener('resize', scheduleRefresh);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
