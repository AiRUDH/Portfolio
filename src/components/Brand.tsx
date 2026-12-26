interface BrandProps {
  showLabel?: boolean;
  subtitle?: string;
}

export function Brand({
  showLabel = true,
  subtitle = "AiRUDH™ is more than a name — it's a commitment to merging human intelligence with artificial intelligence. Strategy meets code. Leadership meets data. Ideas meet execution.",
}: BrandProps) {
  return (
    <section className="manifesto">
      <div className="container">
        {showLabel && (
          <div className="section-label reveal" style={{ justifyContent: 'center' }}>
            [02] Brand
          </div>
        )}
        <div className="manifesto-brand reveal rd1">AiRUDH</div>
        <p className="manifesto-sub reveal rd2">{subtitle}</p>
        <div className="manifesto-tagline reveal rd3">Where Business Meets Intelligence</div>
      </div>
    </section>
  );
}
