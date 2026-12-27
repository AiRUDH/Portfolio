import { useState } from 'react';
import { CtaSection } from '../components/CtaSection';
import { Footer } from '../components/Footer';
import { Marquee } from '../components/Marquee';
import { ParticlesCanvas } from '../components/ParticlesCanvas';
import {
  CASE_STUDIES,
  PROJECTS,
  SITE_META,
  TOOLKIT_ITEMS,
  WORK_MARQUEE,
  type ProjectItem,
} from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal } from '../hooks/useReveal';

type FilterCat = 'all' | ProjectItem['category'];

const FILTER_TABS: { key: FilterCat; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'web', label: 'Web / Product' },
  { key: 'strategy', label: 'Strategy' },
];

export default function WorkPage() {
  useDocumentMeta({
    title: 'Work — Anirudh Jindal | AiRUDH™ Project Portfolio & Case Studies',
    description:
      'Case studies by Anirudh Jindal (AiRUDH™): HPE CodeWar 2024 (85% ML accuracy), AlTron AI System, MySock E-Commerce, Smart India Hackathon 2024. Explore project outcomes, technical capabilities, and leadership results.',
    canonicalPath: '/work',
  });
  useReveal('work');

  const [filter, setFilter] = useState<FilterCat>('all');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleFilter = (cat: FilterCat) => {
    setFilter(cat);
    if ('vibrate' in navigator) navigator.vibrate(6);
  };

  return (
    <main>
      <section className="page-hero" aria-label="Work Portfolio Introduction">
        <ParticlesCanvas />
        <div className="page-hero-content">
          <div className="ph-label reveal">Portfolio</div>
          <h1 className="ph-title reveal rd1">
            Selected
            <br />
            <span className="ph-ghost">Work</span>
          </h1>
          <p className="ph-sub reveal rd2">
            Case studies across AI, strategy, and product leadership.
          </p>
        </div>
      </section>

      <Marquee items={WORK_MARQUEE} />

      <section className="section">
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: '1rem' }}>
            <div className="section-label reveal" style={{ marginBottom: 0 }}>
              [01] Projects
            </div>
            <h2 className="sr-only">Projects</h2>
            <div className="filter-tabs reveal" role="tablist" aria-label="Filter projects">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  className={`filter-tab${filter === tab.key ? ' active' : ''}`}
                  onClick={() => handleFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid" style={{ marginBottom: '4rem' }}>
            {filteredProjects.map((project, idx) => (
              <a
                key={project.id}
                href={`#case-studies`}
                className={`project-card reveal visible${idx % 4 > 0 ? ` rd${idx % 4}` : ''}`}
                data-cat={project.category}
                aria-label={project.ariaLabel}
              >
                <div className="project-card-bg" style={{ background: project.gradient }}>
                  <span
                    className="project-card-watermark"
                    style={{ fontSize: project.workWatermarkSize ?? project.watermarkSize }}
                  >
                    {project.watermark}
                  </span>
                </div>
                <div className="card-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.workSummary ?? project.summary}</p>
                  <div className="card-tags">
                    {project.tags.map((tag) => (
                      <span className="card-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card-arrow" aria-hidden="true">
                  ↗
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      <section className="section" id="case-studies">
        <div className="container">
          <div className="section-label reveal">[02] Case Studies</div>
          <h2 className="sr-only">Case Studies</h2>
          {CASE_STUDIES.map((cs) => (
            <article className="case-detail reveal" key={cs.num}>
              <div className="cd-num">{cs.num}</div>
              <h3 className="cd-title">{cs.title}</h3>
              <div className="cd-org">{cs.org}</div>
              <div className="cd-tags">
                {cs.tags.map((tag) => (
                  <span className="cd-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="cd-desc">{cs.description}</p>
              <div className="cd-metrics">
                {cs.metrics.map((m) => (
                  <div key={m.key}>
                    <div className="cm-val" style={m.accent ? { color: 'var(--accent)' } : undefined}>
                      {m.val}
                    </div>
                    <div className="cm-key">{m.key}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="divider" />

      <section className="section">
        <div className="container">
          <div className="section-label reveal">[03] Toolkit</div>
          <h2 className="sr-only">Toolkit</h2>
          <div className="tools-grid reveal rd1">
            {TOOLKIT_ITEMS.map((tool) => (
              <div className="tool" key={tool}>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      <CtaSection
        line1="Like what"
        ghostLine="you see?"
        primaryLabel="Hire Me ↗"
        primaryTo="/contact"
        secondaryLabel="WhatsApp →"
        secondaryExternalHref={SITE_META.whatsappWorkUrl}
      />

      <Footer variant="work" />
    </main>
  );
}
