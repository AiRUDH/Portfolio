import { Link } from 'react-router-dom';
import { SITE_META } from '../data/siteData';

interface FooterProps {
  variant?: 'home' | 'about' | 'work' | 'contact';
}

export function Footer({ variant = 'home' }: FooterProps) {
  return (
    <>
      <div className="divider" />
      <footer>
        <div>
          <span className="footer-brand">{SITE_META.brand}</span>
          <span style={{ marginLeft: '.5rem' }}>
            {variant === 'home' || variant === 'contact'
              ? `© 2026 ${SITE_META.fullName} · ${SITE_META.shortLocation}`
              : `© 2026 ${SITE_META.fullName}`}
          </span>
        </div>

        {variant === 'contact' ? (
          <span>PM Consultant · AI Strategist · Business Leader</span>
        ) : (
          <span>
            {variant !== 'home' && (
              <>
                <Link to="/contact">Hire Me</Link> ·{' '}
              </>
            )}
            <a href={`mailto:${SITE_META.email}`}>Email</a> ·{' '}
            {variant === 'about' ? (
              <a href={SITE_META.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            ) : (
              <>
                <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                {variant === 'home' && (
                  <>
                    {' '}
                    ·{' '}
                    <a href={SITE_META.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </>
                )}
              </>
            )}
          </span>
        )}
      </footer>
    </>
  );
}
