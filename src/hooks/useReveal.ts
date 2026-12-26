import { useEffect } from 'react';

/**
 * Observes all `.reveal` elements inside the active route and adds `.visible`
 * once scrolled into view. Honors prefers-reduced-motion and bot fast-path.
 */
export function useReveal(depKey: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.visible)');
    if (!els.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBot = document.documentElement.classList.contains('is-bot');

    if (prefersReduced || isBot || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [depKey]);
}
