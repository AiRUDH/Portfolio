import { memo, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  maxAlpha: number;
  fadeSpeed: number;
  fadingIn: boolean;
  hue: number;
}

const LINK_DIST = 130;
const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
const REPEL_DIST = 120;
const REPEL_DIST_SQ = REPEL_DIST * REPEL_DIST;

/**
 * Optimized 60fps particle field:
 * - Squared distance checks avoid Math.sqrt in O(n^2) loop
 * - Pauses automatically when off-screen (IntersectionObserver) or tab hidden
 * - Caches parent bounding rect on resize instead of reading it on every mousemove
 * - Respects prefers-reduced-motion
 */
function ParticlesCanvasBase() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let parentLeft = 0;
    let parentTop = 0;
    let pmx = -1000;
    let pmy = -1000;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;

    const particles: Particle[] = [];
    const maxCount = window.innerWidth < 768 ? 36 : 72;
    const count = Math.min(maxCount, Math.round(window.innerWidth / 18));

    const resetParticle = (p: Particle) => {
      p.x = Math.random() * W;
      p.y = Math.random() * H;
      p.r = Math.random() * 2 + 0.5;
      p.vx = (Math.random() - 0.5) * 0.35;
      p.vy = (Math.random() - 0.5) * 0.35;
      p.alpha = 0;
      p.maxAlpha = Math.random() * 0.45 + 0.1;
      p.fadeSpeed = Math.random() * 0.006 + 0.003;
      p.fadingIn = true;
      p.hue = Math.random() > 0.7 ? 200 : 155;
    };

    const updateRect = () => {
      const r = parent.getBoundingClientRect();
      parentLeft = r.left;
      parentTop = r.top;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = parent.offsetWidth;
      H = parent.offsetHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateRect();
    };

    resize();
    for (let i = 0; i < count; i++) {
      const p: Particle = {
        x: 0,
        y: 0,
        r: 1,
        vx: 0,
        vy: 0,
        alpha: 0,
        maxAlpha: 0.3,
        fadeSpeed: 0.005,
        fadingIn: true,
        hue: 155,
      };
      resetParticle(p);
      particles.push(p);
    }

    const animate = () => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - pmx;
        const dy = p.y - pmy;
        const dSq = dx * dx + dy * dy;
        if (dSq > 0 && dSq < REPEL_DIST_SQ) {
          const d = Math.sqrt(dSq);
          p.x += (dx / d) * 1.5;
          p.y += (dy / d) * 1.5;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.fadingIn) {
          p.alpha += p.fadeSpeed;
          if (p.alpha >= p.maxAlpha) p.fadingIn = false;
        } else {
          p.alpha -= p.fadeSpeed * 0.4;
          if (p.alpha <= 0) resetParticle(p);
        }
        if (p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) resetParticle(p);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,50%,${p.alpha})`;
        ctx.fill();

        if (p.r > 1.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue},100%,50%,${p.alpha * 0.1})`;
          ctx.fill();
        }
      }

      ctx.lineWidth = 0.4;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DIST_SQ) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / LINK_DIST) * 0.06;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,255,136,${alpha})`;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const startIfReady = () => {
      if (isVisible && isTabVisible && !rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pmx = e.clientX - parentLeft;
      pmy = e.clientY - parentTop;
    };
    const onMouseLeave = () => {
      pmx = -1000;
      pmy = -1000;
    };
    const onVisibility = () => {
      isTabVisible = !document.hidden;
      startIfReady();
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        startIfReady();
      },
      { threshold: 0 },
    );
    io.observe(parent);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };

    parent.addEventListener('mousemove', onMouseMove, { passive: true });
    parent.addEventListener('mouseleave', onMouseLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    startIfReady();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      parent.removeEventListener('mousemove', onMouseMove);
      parent.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', updateRect);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas id="particles-canvas" ref={canvasRef} aria-hidden="true" />;
}

export const ParticlesCanvas = memo(ParticlesCanvasBase);
