import { PROCESS_STEPS } from '../data/siteData';

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-header-row process-header-row">
          <div className="section-label reveal" style={{ marginBottom: 0 }}>
            [04] How I Work
          </div>
          <h2 className="sr-only">How I Work</h2>
          <span className="mobile-swipe-hint" aria-hidden="true">
            Swipe →
          </span>
        </div>
        <div className="process-grid process-swipe-track reveal rd1">
          {PROCESS_STEPS.map((step) => (
            <div className="proc-card" key={step.num}>
              <div className="proc-num">{step.num}</div>
              <div className="proc-title">{step.title}</div>
              <div className="proc-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
