import { Link, useLocation } from 'react-router-dom';

function haptic(ms = 8) {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(ms);
  }
}

interface NavbarProps {
  onOpenQuickConnect: () => void;
}

export function Navbar({ onOpenQuickConnect }: NavbarProps) {
  const { pathname } = useLocation();
  const isActive = (path: string) => (pathname === path ? 'nav-link active' : 'nav-link');

  return (
    <header>
      <nav id="nav" role="navigation" aria-label="Primary Navigation">
        <div className="nav-brand-group">
          <Link to="/" className="nav-logo mag" aria-label="AiRUDH Home">
            Ai<span>RUDH</span>
          </Link>
          {/* Mobile-only live availability line (WhatsApp-inspired, AiRUDH dark palette) */}
          <span className="mobile-status-pill" aria-label="Available Worldwide, Replies Fast">
            <span className="status-dot-live" aria-hidden="true" />
            Available Worldwide · Replies Fast
          </span>
        </div>

        {/* Desktop / Tablet Persistent Navigation + 1-Click CTA */}
        <div className="nav-menu" id="primary-nav-menu">
          <Link to="/" className={isActive('/')}>
            Home
          </Link>
          <Link to="/about" className={isActive('/about')}>
            About
          </Link>
          <Link to="/work" className={isActive('/work')}>
            Work
          </Link>
          <Link
            to="/contact"
            className="nav-cta mag"
            aria-label="Hire Anirudh Jindal"
            onClick={() => haptic(10)}
          >
            Hire Me ↗
          </Link>
        </div>

        {/* Mobile-only 1-Tap Quick-Connect Chat Trigger */}
        <button
          type="button"
          className="mobile-qc-trigger"
          aria-label="Open quick connect message drawer"
          onClick={() => {
            haptic(8);
            onOpenQuickConnect();
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span className="mobile-qc-dot" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
