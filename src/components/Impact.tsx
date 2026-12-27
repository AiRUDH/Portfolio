import { useEffect, useRef, useState } from 'react';
import { IMPACT_STATS, type StatItem } from '../data/siteData';

function StatCell({ item }: { item: StatItem }) {
  // Always initialize with the real stat value so users and crawlers NEVER see 0
  const [displayVal, setDisplayVal] = useState<number>(item.target);
  const cellRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = cellRef.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBot = document.documentElement.classList.contains('is-bot');
    if (prefersReduced || isBot || !('IntersectionObserver' in window)) return;

    let rafId = 0;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        obs.disconnect();

        // Start from a non-zero proportion so 0 is never flashed
        const from = Math.max(1, Math.floor(item.target * 0.35));
        const to = item.target;
        const duration = 1100;
        let startTs = 0;

        const step = (ts: number) => {
          if (!startTs) startTs = ts;
          const progress = Math.min((ts - startTs) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(from + (to - from) * eased);
          setDisplayVal(current);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayVal(to);
          }
        };

        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [item.target]);

  return (
    <div className="stat-cell" ref={cellRef}>
      <div className="stat-num">
        <span aria-label={`${item.target}${item.suffix}`}>
          {displayVal}
          {item.suffix}
        </span>
      </div>
      <div className="stat-label">{item.label}</div>
    </div>
  );
}

export function Impact() {
  return (
    <section className="section" id="stats">
      <div className="container">
        <div className="section-label reveal">[05] Impact</div>
        <h2 className="sr-only">Impact</h2>
        <div className="stats-bar reveal rd1">
          {IMPACT_STATS.map((item) => (
            <StatCell item={item} key={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
