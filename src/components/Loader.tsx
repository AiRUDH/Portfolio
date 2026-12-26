import { useEffect, useState } from 'react';

interface LoaderProps {
  onDone: () => void;
}

export function Loader({ onDone }: LoaderProps) {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const isBot = document.documentElement.classList.contains('is-bot');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isBot || prefersReduced) {
      setRemoved(true);
      onDone();
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      onDone();
    }, 560);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 1050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [onDone]);

  if (removed) return null;

  return (
    <div id="loader" className={fading ? 'done' : undefined} aria-hidden="true">
      <div className="loader-brand">
        Ai<span>RUDH</span>
      </div>
      <div className="loader-bar">
        <div className="loader-fill" />
      </div>
    </div>
  );
}
