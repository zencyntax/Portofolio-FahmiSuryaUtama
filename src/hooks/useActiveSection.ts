import { useEffect, useState } from 'react';

export const SECTION_IDS = [
  'home',
  'about',
  'projects',
  'certificates',
  'experience',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const NAV_JUMP_EVENT = 'portfolio:nav-jump';

export function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('home');

  useEffect(() => {
    let lockedId: SectionId | null = null;
    let unlockTimer = 0;

    // Scroll-line detection stays correct for very tall sticky tracks, unlike intersection ratios.
    const compute = () => {
      if (lockedId) {
        setActive(lockedId);
        return;
      }
      const triggerY = window.innerHeight * 0.35;
      let current: SectionId = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) current = 'contact';
      setActive(current);
    };

    const onNavJump = (event: Event) => {
      const id = (event as CustomEvent<SectionId>).detail;
      if (!isSectionId(id)) return;
      lockedId = id;
      setActive(id);
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        lockedId = null;
        compute();
      }, 1400);
    };

    compute();
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', compute, { passive: true });
    window.addEventListener(NAV_JUMP_EVENT, onNavJump);
    return () => {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
      window.removeEventListener(NAV_JUMP_EVENT, onNavJump);
      window.clearTimeout(unlockTimer);
    };
  }, []);

  return active;
}
