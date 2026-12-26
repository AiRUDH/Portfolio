import { Link } from 'react-router-dom';
import { ABOUT_SKILL_TAGS } from '../data/siteData';

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-photo reveal">
            <picture>
              <source
                srcSet="/images/anirudh-profile-800.webp 800w, /images/anirudh-profile-1200.webp 1200w"
                sizes="(max-width: 768px) 280px, 400px"
                type="image/webp"
              />
              <img
                src="/Professional_PIC-Photoroom.jpg"
                alt="Anirudh Jindal — Project Manager & AI Strategist from India"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="about-body">
            <div className="section-label reveal">[01] About</div>
            <h2 className="reveal rd1">
              Building bridges between <strong style={{ color: 'var(--accent)' }}>strategy</strong>{' '}
              and execution.
            </h2>
            <p className="reveal rd2">
              I'm <strong>Anirudh Jindal</strong>, known globally as <strong>AiRUDH™</strong> — a
              Project Manager, Business Strategist, and AI Builder from Baraut, India. I work at the
              intersection of technology and business leadership, turning complex challenges into
              measurable outcomes.
            </p>
            <p className="reveal rd3">
              From IT operations and CRM to strategic leadership and AI-driven automation — I
              discovered that the biggest leverage isn't technical. It's{' '}
              <strong>systems thinking and people alignment</strong>.
            </p>
            <div className="skills-tags reveal rd4">
              {ABOUT_SKILL_TAGS.map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="btn-group-row reveal rd4">
              <Link to="/about" className="btn-outline mag">
                Full Profile →
              </Link>
              <Link to="/contact" className="btn-accent mag">
                Hire Me ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
