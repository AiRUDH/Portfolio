import { useEffect } from 'react';

/**
 * Single passive, rAF-coalesced scroll engine that drives:
 * - #scroll-progress (GPU scaleX transform)
 * - #nav.scrolled class
 * - #fab.show class
 * - hero #particles-canvas parallax (GPU translate3d)
 *
 * Uses ResizeObserver to cache document & hero heights so scroll ticks
 * NEVER trigger synchronous layout reflows.
 */
export function useScrollEngine(routeKey: string) {
  useEffect(() => {
    const progressEl = document.getElementById('scroll-progress');
    const navEl = document.getElementById('nav');
    const fabEl = document.getElementById('fab');
    const heroEl = document.querySelector<HTMLElement>('.hero, .page-hero');
    const canvasEl = document.getElementById('particles-canvas');

    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let heroHeight = heroEl ? heroEl.offsetHeight : 0;
    let rafId = 0;

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      heroHeight = heroEl ? heroEl.offsetHeight : 0;
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;

      if (progressEl) {
        const ratio = Math.min(Math.max(y / maxScroll, 0), 1);
        progressEl.style.transform = `scaleX(${ratio})`;
      }

      if (navEl) {
        navEl.classList.toggle('scrolled', y > 60);
      }

      if (fabEl) {
        fabEl.classList.toggle('show', y > 500);
      }

      if (canvasEl && heroHeight > 0 && y <= heroHeight) {
        const p = Math.min(y / heroHeight, 1);
        canvasEl.style.transform = `translate3d(0, ${(p * 20).toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    if (heroEl) ro.observe(heroEl);

    measure();
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      ro.disconnect();
    };
  }, [routeKey]);
}
