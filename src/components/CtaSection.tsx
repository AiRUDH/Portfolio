import { Link } from 'react-router-dom';

interface CtaSectionProps {
  line1?: string;
  ghostLine?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  secondaryExternalHref?: string;
}

export function CtaSection({
  line1 = "Let's build",
  ghostLine = 'something great.',
  primaryLabel = 'Start a Conversation ↗',
  primaryTo = '/contact',
  secondaryLabel = 'View All Work →',
  secondaryTo = '/work',
  secondaryExternalHref,
}: CtaSectionProps) {
  return (
    <section className="section cta-section">
      <div className="container">
        <h2 className="cta-headline reveal">
          {line1}
          <br />
          <span className="cta-ghost">{ghostLine}</span>
        </h2>
        <div className="cta-buttons reveal rd2">
          <Link to={primaryTo} className="btn-accent mag">
            {primaryLabel}
          </Link>
          {secondaryExternalHref ? (
            <a
              href={secondaryExternalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mag"
            >
              {secondaryLabel}
            </a>
          ) : (
            <Link to={secondaryTo} className="btn-outline mag">
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
