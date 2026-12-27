import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { Footer } from '../components/Footer';
import { Marquee } from '../components/Marquee';
import { ParticlesCanvas } from '../components/ParticlesCanvas';
import {
  ABOUT_MARQUEE,
  LEADERSHIP_SKILLS,
  SITE_META,
  TECH_SKILLS,
  VALUES_LIST,
} from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal } from '../hooks/useReveal';

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Anirudh Jindal — AiRUDH™ | PM, AI Strategist & Business Leader',
    description:
      'The story, values, and capabilities of Anirudh Jindal (AiRUDH™). Project Manager from Baraut, Uttar Pradesh, India. HPE CodeWar 2024 Winner. Smart India Hackathon 2024 Qualifier. Creator of AlTron AI. Available for worldwide consulting.',
    canonicalPath: '/about',
    ogType: 'profile',
  });
  useReveal('about');

  const skillsRef = useRef<HTMLDivElement>(null);
  const [skillsActive, setSkillsActive] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      document.documentElement.classList.contains('is-bot') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (skillsActive) return;
    const grid = skillsRef.current;
    if (!grid) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSkillsActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(grid);
    return () => obs.disconnect();
  }, [skillsActive]);

  return (
    <main>
      <section className="page-hero page-hero-about" aria-label="About Introduction">
        <ParticlesCanvas />
        <div className="page-hero-content">
          <div className="ph-label reveal">About</div>
          <h1 className="ph-title reveal rd1">
            The
            <br />
            <span className="ph-ghost">Person</span>
          </h1>
        </div>
      </section>

      <Marquee items={ABOUT_MARQUEE} />

      <section className="section">
        <div className="container">
          <div className="bio-split">
            <div className="bio-photo reveal">
              <div className="bio-photo-wrap">
                <picture>
                  <source
                    srcSet="/images/anirudh-profile-800.webp 800w, /images/anirudh-profile-1200.webp 1200w"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    type="image/webp"
                  />
                  <img
                    src="/Professional_PIC-Photoroom.jpg"
                    alt="Anirudh Jindal — Project Manager & AI Strategist from Baraut, India"
                    width={400}
                    height={500}
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="bio-cap">
                <span>Anirudh Jindal · AiRUDH™</span>
                <Link to="/contact">Hire Me ↗</Link>
              </div>
            </div>

            <div className="bio-text">
              <div className="section-label reveal">[01] Bio</div>
              <h2 className="reveal rd1">
                Building bridges between <span style={{ color: 'var(--accent)' }}>strategy</span>{' '}
                and execution.
              </h2>
              <p className="reveal rd2">
                I'm <strong>Anirudh Jindal</strong>, known globally as <strong>AiRUDH™</strong> — a
                Project Manager, Business Strategist, and AI Builder based in{' '}
                <strong>{SITE_META.location}</strong>.
              </p>
              <p className="reveal rd3">
                I started in <em>IT operations and CRM</em>, then pivoted to strategic leadership
                and AI-driven automation after recognising that the biggest leverage in any
                organisation isn't technical — it's systems thinking and{' '}
                <strong>people alignment</strong>.
              </p>
              <p className="reveal rd4">
                Today, I work with clients and teams globally, leading cross-functional engagements
                across{' '}
                <strong>product development, process automation, and digital transformation</strong>.
              </p>

              <div className="quote-block reveal">
                I don't measure success by how busy the team is. I measure it by how clearly
                everyone understands what we're building — and why.
              </div>

              <div className="facts-grid reveal">
                <div className="fact-cell">📍 Baraut, UP, India</div>
                <div className="fact-cell">📱 {SITE_META.phoneDisplay}</div>
                <div className="fact-cell">
                  <a href={`mailto:${SITE_META.email}`}>📧 {SITE_META.email}</a>
                </div>
                <div className="fact-cell">
                  <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    💼 LinkedIn ↗
                  </a>
                </div>
              </div>

              <div className="btn-group-row reveal">
                <Link to="/contact" className="btn-accent mag">
                  Hire Me ↗
                </Link>
                <Link to="/work" className="btn-outline mag">
                  See Work →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      <Brand
        showLabel={false}
        subtitle="Strategy meets code. Leadership meets data. Ideas meet execution."
      />

      <div className="divider" />

      <section className="section">
        <div className="container">
          <div className="section-label reveal">[02] Values</div>
          <h2 className="sr-only">Values</h2>
          <div>
            {VALUES_LIST.map((val, idx) => (
              <div className={`val-row reveal${idx > 0 ? ` rd${idx}` : ''}`} key={val.title}>
                <span className="val-icon" aria-hidden="true">
                  {val.icon}
                </span>
                <div>
                  <div className="val-title">{val.title}</div>
                  <div className="val-desc">{val.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      <section className="section">
        <div className="container">
          <div className="section-label reveal">[03] Capabilities</div>
          <h2 className="sr-only">Capabilities</h2>
          <div className="sk-cols" id="skills-grid" ref={skillsRef}>
            <div className="reveal rd1">
              <div className="sk-cat">Leadership &amp; Strategy</div>
              {LEADERSHIP_SKILLS.map((skill) => (
                <div className="sk-row" key={skill.name}>
                  <div className="sk-hd">
                    <span>{skill.name}</span>
                    <span className="sk-pct">{skill.level}</span>
                  </div>
                  <div className="sk-track">
                    <div
                      className="sk-fill"
                      style={{ transform: `scaleX(${skillsActive ? skill.level / 100 : 0})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal rd2">
              <div className="sk-cat">Technical &amp; AI</div>
              {TECH_SKILLS.map((skill) => (
                <div className="sk-row" key={skill.name}>
                  <div className="sk-hd">
                    <span>{skill.name}</span>
                    <span className="sk-pct">{skill.level}</span>
                  </div>
                  <div className="sk-track">
                    <div
                      className="sk-fill"
                      style={{ transform: `scaleX(${skillsActive ? skill.level / 100 : 0})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer variant="about" />
    </main>
  );
}
