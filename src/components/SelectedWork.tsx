import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/siteData';

export function SelectedWork() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-header-row">
          <div className="section-label reveal" style={{ marginBottom: 0 }}>
            [03] Selected Work
          </div>
          <h2 className="sr-only">Selected Work</h2>
          <span className="mobile-swipe-hint" aria-hidden="true">
            Swipe →
          </span>
          <Link to="/work" className="btn-outline reveal mag desktop-only-cta" style={{ fontSize: '.75rem' }}>
            All Projects →
          </Link>
        </div>

        <div className="projects-grid projects-swipe-track">
          {featured.map((project, idx) => (
            <Link
              key={project.id}
              to="/work"
              className={`project-card reveal${idx > 0 ? ` rd${idx}` : ''}`}
              data-cat={project.category}
              aria-label={project.ariaLabel}
            >
              <div className="project-card-bg" style={{ background: project.gradient }}>
                <span
                  className="project-card-watermark"
                  style={{ fontSize: project.watermarkSize }}
                >
                  {project.watermark}
                </span>
              </div>
              <div className="card-overlay">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
