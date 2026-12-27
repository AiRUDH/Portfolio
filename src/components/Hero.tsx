import { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXECUTIVE_PROOF, HERO_BADGES, HERO_PHRASES } from '../data/siteData';
import { ParticlesCanvas } from './ParticlesCanvas';

interface HeroProps {
  ready: boolean;
}

const HEADLINE_WORDS: { text: string; accent?: boolean; brAfter?: boolean }[] = [
  { text: 'Anirudh' },
  { text: 'Jindal' },
  { text: '—', brAfter: true },
  { text: 'Project', accent: true },
  { text: 'Manager', accent: true },
  { text: '&', brAfter: true },
  { text: 'AI' },
  { text: 'Strategist.' },
];

export function Hero({ ready }: HeroProps) {
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return HEADLINE_WORDS.length;
    const isBot = document.documentElement.classList.contains('is-bot');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isBot || reduced ? HEADLINE_WORDS.length : 0;
  });

  const [typed, setTyped] = useState<string>(() => {
    if (typeof window === 'undefined') return HERO_PHRASES[0];
    const isBot = document.documentElement.classList.contains('is-bot');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isBot || reduced ? HERO_PHRASES[0] : '';
  });

  useEffect(() => {
    if (!ready) return;
    const isBot = document.documentElement.classList.contains('is-bot');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isBot || reduced) {
      setVisibleCount(HEADLINE_WORDS.length);
      return;
    }

    const timers: number[] = [];
    HEADLINE_WORDS.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, idx + 1));
      }, 120 + idx * 80);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const isBot = document.documentElement.classList.contains('is-bot');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isBot || reduced) {
      setTyped(HERO_PHRASES[0]);
      return;
    }

    let pi = 0;
    let ci = 0;
    let deleting = false;
    let timer = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const phrase = HERO_PHRASES[pi];
      if (!deleting) {
        ci += 1;
        setTyped(phrase.substring(0, ci));
        if (ci === phrase.length) {
          timer = window.setTimeout(() => {
            deleting = true;
            tick();
          }, 2000);
          return;
        }
      } else {
        ci -= 1;
        setTyped(phrase.substring(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % HERO_PHRASES.length;
        }
      }
      timer = window.setTimeout(tick, deleting ? 40 : 75);
    };

    timer = window.setTimeout(tick, 700);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ready]);

  return (
    <section className="hero" aria-label="Introduction">
      <ParticlesCanvas />
      <div className="hero-shapes" aria-hidden="true">
        <div className="h-shape" />
        <div className="h-shape" />
        <div className="h-shape" />
        <div className="h-shape" />
      </div>

      <div className="hero-content">
        <h1 className="hero-headline">
          {HEADLINE_WORDS.map((word, idx) => (
            <Fragment key={`${word.text}-${idx}`}>
              <span
                className={`word${idx < visibleCount ? ' word-visible' : ''}`}
                style={word.accent ? { color: 'var(--accent)' } : undefined}
              >
                {word.text}
              </span>
              {word.brAfter ? <br /> : idx < HEADLINE_WORDS.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>

        <p className="hero-sub">
          <span id="typewriter" className="typewriter" aria-live="polite">
            {typed}
          </span>
        </p>

        <div className="hero-badges">
          {HERO_BADGES.map((badge) => (
            <span className="h-badge" key={badge}>
              <span className="b-dot" aria-hidden="true" />
              {badge}
            </span>
          ))}
        </div>

        {/* Desktop (>= 1024px) 3-Second Executive Proof Strip */}
        <div className="exec-proof-strip" aria-label="Key achievements and impact">
          {EXECUTIVE_PROOF.map((item) => (
            <div className="exec-proof-item" key={item.label}>
              <span className={item.highlight ? 'exec-proof-val accent' : 'exec-proof-val'}>
                {item.value}
              </span>
              <span className="exec-proof-label">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-cta-row">
          <Link to="/contact" className="hero-cta mag">
            Start a Conversation ↗
          </Link>
          <Link to="/work" className="hero-cta-sec mag">
            View Work →
          </Link>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
