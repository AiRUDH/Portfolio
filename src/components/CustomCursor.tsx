import { useEffect, useRef } from 'react';

const HOVER_SELECTOR =
  'a, button, .project-card, .filter-tab, .nav-cta, .btn-accent, .btn-outline, .social-icon, .submit-btn, .ca-btn, .skill-tag, .hero-cta, .hero-cta-sec, .form-toggle';

/**
 * GPU-only custom cursor. Uses translate3d + scale ONLY (zero left/top/width/height reflow).
 * Sleeps when the ring has settled to 0% idle CPU usage and disables itself on touch devices.
 */
export function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (hover: none)').matches) return;

    const cur = curRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const tick = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      scale += (targetScale - scale) * 0.2;

      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;

      const settled =
        Math.abs(mx - rx) < 0.15 &&
        Math.abs(my - ry) < 0.15 &&
        Math.abs(targetScale - scale) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cur.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      wake();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(HOVER_SELECTOR)) {
        ring.classList.add('hover');
        targetScale = 1.5;
        wake();
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(HOVER_SELECTOR)) {
        ring.classList.remove('hover');
        targetScale = 1;
        wake();
      }
    };

    const onDown = () => {
      targetScale = 0.8;
      wake();
    };

    const onUp = () => {
      targetScale = ring.classList.contains('hover') ? 1.5 : 1;
      wake();
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    document.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseup', onUp, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={curRef} aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
