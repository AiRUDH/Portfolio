import { useState, type FormEvent } from 'react';
import { Footer } from '../components/Footer';
import { Marquee } from '../components/Marquee';
import { ParticlesCanvas } from '../components/ParticlesCanvas';
import {
  CONTACT_MARQUEE,
  OPEN_TO_ITEMS,
  QUICK_REPLIES,
  SITE_META,
  SITE_URL,
} from '../data/siteData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal } from '../hooks/useReveal';

type SubmitState = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured';

interface DraftFallback {
  mailtoHref: string;
  whatsappHref: string;
}

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();
const LIVE_ROOM_URL = 'https://meet.google.com/ymz-gqcz-zsg';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function buildFallbackLinks(
  name: string,
  company: string,
  email: string,
  engagementType: string,
  message: string,
): DraftFallback {
  const subject = engagementType
    ? `Project Brief (${engagementType}) — ${name}`
    : `Project Brief — ${name}`;
  const bodyLines = [
    `Name: ${name}`,
    company ? `Company: ${company}` : null,
    `Email: ${email}`,
    engagementType ? `Engagement Type: ${engagementType}` : null,
    '',
    message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return {
    mailtoHref: `mailto:${SITE_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`,
    whatsappHref: `https://wa.me/919897470837?text=${encodeURIComponent(bodyLines)}`,
  };
}

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Anirudh Jindal — AiRUDH™ | Hire a PM & AI Strategist',
    description:
      'Hire Anirudh Jindal (AiRUDH™) for project management, AI automation, and business strategy. Connect via WhatsApp, email, or LinkedIn. 24h reply guaranteed. Available for worldwide consulting.',
    canonicalPath: '/contact',
  });
  useReveal('contact');

  const [formOpen, setFormOpen] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [fallbackLinks, setFallbackLinks] = useState<DraftFallback | null>(null);
  const [quickId, setQuickId] = useState<string>(QUICK_REPLIES[0].id);

  const activeQuick = QUICK_REPLIES.find((r) => r.id === quickId) ?? QUICK_REPLIES[0];
  const quickWaHref = `https://wa.me/919897470837?text=${encodeURIComponent(activeQuick.message)}`;
  const quickMailHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(activeQuick.subject)}&body=${encodeURIComponent(activeQuick.message)}`;

  const handleToggleForm = () => {
    setFormOpen((prev) => !prev);
    if ('vibrate' in navigator) navigator.vibrate(8);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (submitState === 'sending') return;

    const formData = new FormData(form);
    const botcheck = String(formData.get('botcheck') ?? '').trim();
    if (botcheck) return;

    const name = String(formData.get('name') ?? '').trim();
    const company = String(formData.get('company') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const engagementType = String(formData.get('engagementType') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (name.length < 2) {
      setSubmitState('error');
      setFallbackLinks(null);
      setFeedbackMsg('Please enter your name (at least 2 characters).');
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setSubmitState('error');
      setFallbackLinks(null);
      setFeedbackMsg('Please enter a valid email address.');
      return;
    }

    if (message.length < 10) {
      setSubmitState('error');
      setFallbackLinks(null);
      setFeedbackMsg('Please add a brief message (at least 10 characters).');
      return;
    }

    const fallback = buildFallbackLinks(name, company, email, engagementType, message);

    if (!CONTACT_ENDPOINT) {
      setSubmitState('unconfigured');
      setFallbackLinks(fallback);
      setFeedbackMsg(
        'Direct form submission is not configured on this deployment yet. Use Email or WhatsApp below to send your pre-filled brief directly.',
      );
      return;
    }

    if ('vibrate' in navigator) navigator.vibrate(15);
    setSubmitState('sending');
    setFeedbackMsg('');
    setFallbackLinks(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          company,
          email,
          engagementType,
          message,
          subject: engagementType
            ? `Portfolio Brief (${engagementType}) — ${name}`
            : `Portfolio Brief — ${name}`,
          source: `${SITE_URL}/contact`,
        }),
        signal: controller.signal,
      });

      let payload: { success?: boolean; message?: string; error?: string } | null = null;
      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        payload = (await response.json()) as {
          success?: boolean;
          message?: string;
          error?: string;
        };
      }

      if (!response.ok || payload?.success === false) {
        const serverMsg = payload?.message || payload?.error;
        throw new Error(serverMsg || `Request failed with status ${response.status}.`);
      }

      setSubmitState('sent');
      setFeedbackMsg('Your brief has been delivered. I will reply within 24 hours.');
      setFallbackLinks(null);
      form.reset();
      if ('vibrate' in navigator) navigator.vibrate(30);
    } catch (err) {
      const reason =
        err instanceof DOMException && err.name === 'AbortError'
          ? 'The request timed out.'
          : err instanceof Error
            ? err.message
            : 'Unable to send your brief right now.';
      setSubmitState('error');
      setFallbackLinks(fallback);
      setFeedbackMsg(`${reason} Please try again or send your pre-filled brief directly below.`);
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <main>
      <section className="page-hero" aria-label="Contact Introduction">
        <ParticlesCanvas />
        <div className="page-hero-content">
          <div className="avail-badge reveal">
            <span className="avail-dot" aria-hidden="true" />
            <span className="avail-label-desktop">Currently Available</span>
            <span className="avail-label-mobile">Available Worldwide · Replies Fast</span>
          </div>
          <h1 className="ph-title reveal rd1">
            Let's
            <br />
            <span className="ph-ghost">Talk</span>
          </h1>
          <p className="ph-sub reveal rd2">
            I reply within 24 hours. Every great engagement starts with a single message.
          </p>
        </div>
      </section>

      <Marquee items={CONTACT_MARQUEE} />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* LEFT COLUMN: CONNECT HUB */}
            <div>
              <div className="section-label reveal">[01] Connect</div>
              <h2
                className="reveal rd1"
                style={{
                  fontWeight: 900,
                  fontSize: 'clamp(1.8rem,4.5vw,2.8rem)',
                  letterSpacing: '-.03em',
                  marginBottom: '.75rem',
                }}
              >
                Pick your lane.
              </h2>
              <p
                className="reveal rd2"
                style={{
                  color: 'var(--muted)',
                  fontSize: '.9rem',
                  marginBottom: '2.5rem',
                  maxWidth: '440px',
                }}
              >
                No forms. No friction. Just pick the channel that works for you — I'm reachable
                everywhere.
              </p>

              <div className="connect-hub connect-hub-inline reveal rd2">
                {/* Mobile-only WhatsApp-inspired Quick-Reply Bar (AiRUDH dark theme) */}
                <div className="mobile-qc-inline" aria-label="Quick message templates">
                  <div className="mobile-qc-inline-head">
                    <span className="status-dot-live" aria-hidden="true" />
                    <span>Quick Message · Replies Fast</span>
                  </div>
                  <div className="qc-chips" role="group" aria-label="Quick reply topics">
                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply.id}
                        type="button"
                        className={`qc-chip${reply.id === activeQuick.id ? ' active' : ''}`}
                        aria-pressed={reply.id === activeQuick.id}
                        onClick={() => setQuickId(reply.id)}
                      >
                        {reply.label}
                      </button>
                    ))}
                  </div>
                  <div className="qc-bubble qc-bubble-out" aria-live="polite">
                    <p>{activeQuick.message}</p>
                  </div>
                  <div className="qc-actions">
                    <a
                      href={quickWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="qc-btn qc-btn-primary"
                    >
                      WhatsApp ↗
                    </a>
                    <a href={quickMailHref} className="qc-btn qc-btn-secondary">
                      Email ↗
                    </a>
                  </div>
                </div>

                <div className="connect-actions">
                  {/* 1. WhatsApp */}
                  <a
                    href={SITE_META.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ca-btn ca-whatsapp mag"
                  >
                    <span className="ca-icon" aria-hidden="true">
                      💬
                    </span>
                    <span className="ca-text">
                      <span className="ca-label">WhatsApp</span>
                      <span className="ca-hint">Instant · prefilled message</span>
                    </span>
                  </a>

                  {/* 2. Google Meet — ENTER LIVE ROOM (High-contrast animated primary card) */}
                  <a
                    href={LIVE_ROOM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ca-btn ca-meet ca-meet-live mag"
                    aria-label="Enter Live Room on Google Meet"
                    onClick={() => {
                      if ('vibrate' in navigator) navigator.vibrate(12);
                    }}
                  >
                    <span className="ca-icon ca-meet-icon" aria-hidden="true">
                      📹
                    </span>
                    <span className="ca-text ca-meet-text">
                      <span className="ca-label ca-meet-label">
                        <span className="avail-dot ca-meet-dot" aria-hidden="true" />
                        ENTER LIVE ROOM
                      </span>
                      <span className="ca-hint ca-meet-hint">Google Meet · Direct face-to-face call</span>
                    </span>
                  </a>

                  {/* 3. Email */}
                  <a href={SITE_META.emailInquiryHref} className="ca-btn ca-email mag">
                    <span className="ca-icon" aria-hidden="true">
                      📧
                    </span>
                    <span className="ca-text">
                      <span className="ca-label">Email</span>
                      <span className="ca-hint">Pre-drafted · one click</span>
                    </span>
                  </a>

                  {/* 4. LinkedIn */}
                  <a
                    href={SITE_META.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ca-btn ca-linkedin mag"
                  >
                    <span className="ca-icon" aria-hidden="true">
                      💼
                    </span>
                    <span className="ca-text">
                      <span className="ca-label">LinkedIn</span>
                      <span className="ca-hint">Professional · DM Open</span>
                    </span>
                  </a>

                  {/* 5. Call Now */}
                  <a href={SITE_META.phoneHref} className="ca-btn ca-schedule mag">
                    <span className="ca-icon" aria-hidden="true">
                      📞
                    </span>
                    <span className="ca-text">
                      <span className="ca-label">Call Now</span>
                      <span className="ca-hint">Direct · IST timezone</span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="contact-meta-list reveal rd3">
                <div className="contact-link contact-meta-item">
                  <div>
                    <div className="cl-label">Location</div>
                    <div className="cl-value">{SITE_META.location}</div>
                  </div>
                </div>
                <div className="contact-link contact-meta-item">
                  <div>
                    <div className="cl-label">Timezone</div>
                    <div className="cl-value">{SITE_META.timezone}</div>
                  </div>
                </div>
                <div className="contact-link contact-meta-item">
                  <div>
                    <div className="cl-label">Response Time</div>
                    <div className="cl-value" style={{ color: 'var(--accent)' }}>
                      &lt; 24 hours
                    </div>
                  </div>
                </div>
              </div>

              <div className="social-icons reveal rd4">
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  💼
                </a>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  🐙
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="social-icon"
                  title="Email"
                  aria-label="Email"
                >
                  📧
                </a>
                <a
                  href={SITE_META.whatsappBareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="WhatsApp"
                  aria-label="WhatsApp"
                  style={{ borderColor: 'rgba(37,211,102,.3)' }}
                >
                  💬
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: OPTIONAL COLLAPSIBLE FORM */}
            <div className="reveal rd3">
              <div className="form-header-row">
                <h2
                  style={{
                    fontWeight: 900,
                    fontSize: 'clamp(1.3rem,2.5vw,1.7rem)',
                    letterSpacing: '-.02em',
                  }}
                >
                  Or send a brief.
                </h2>
                <button
                  type="button"
                  className={`form-toggle mag${formOpen ? ' open' : ''}`}
                  aria-expanded={formOpen}
                  aria-controls="collapsible-brief-form"
                  onClick={handleToggleForm}
                >
                  <span>{formOpen ? 'Hide form' : 'Expand form'}</span>
                  <span className="ft-arrow" aria-hidden="true">
                    ▼
                  </span>
                </button>
              </div>
              <p style={{ fontSize: '.82rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                Prefer a structured message? Open the form below — it helps me prepare for our first
                call.
              </p>

              <div
                id="collapsible-brief-form"
                className={`collapsible-form${formOpen ? ' open' : ''}`}
              >
                <div className="collapsible-inner">
                  <form
                    className="contact-form"
                    id="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <input
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      className="sr-only"
                      aria-hidden="true"
                    />
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="brief-name">Name *</label>
                        <input
                          id="brief-name"
                          name="name"
                          type="text"
                          placeholder="Your name"
                          autoComplete="name"
                          minLength={2}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="brief-company">Company</label>
                        <input
                          id="brief-company"
                          name="company"
                          type="text"
                          placeholder="Optional"
                          autoComplete="organization"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="brief-email">Email *</label>
                      <input
                        id="brief-email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="brief-type">Engagement Type</label>
                      <select id="brief-type" name="engagementType" defaultValue="">
                        <option value="">What are you looking for?</option>
                        <option>Project Management</option>
                        <option>Business Strategy</option>
                        <option>AI &amp; Automation</option>
                        <option>Fractional PM Role</option>
                        <option>Product Build / Co-founder</option>
                        <option>Speaking / Mentoring</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="brief-message">Message *</label>
                      <textarea
                        id="brief-message"
                        name="message"
                        rows={5}
                        placeholder="Describe your project, timeline, and budget range…"
                        minLength={10}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className={`submit-btn mag${submitState === 'sent' ? ' sent' : ''}`}
                      disabled={submitState === 'sending'}
                    >
                      {submitState === 'sending' ? (
                        <span>Sending…</span>
                      ) : submitState === 'sent' ? (
                        <>
                          <span style={{ fontSize: '1.4rem' }}>✓</span> Brief delivered
                        </>
                      ) : (
                        <>
                          <span>Send Brief</span>
                          <span>↗</span>
                        </>
                      )}
                    </button>

                    {feedbackMsg && (
                      <div
                        className={`form-feedback form-feedback-${submitState}`}
                        role={
                          submitState === 'error' || submitState === 'unconfigured'
                            ? 'alert'
                            : 'status'
                        }
                        aria-live="polite"
                      >
                        <p>{feedbackMsg}</p>
                        {fallbackLinks && (
                          <div className="form-fallback-links">
                            <a href={fallbackLinks.mailtoHref}>Send via Email ↗</a>
                            <a
                              href={fallbackLinks.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Send via WhatsApp ↗
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <p
                      style={{
                        fontSize: '.65rem',
                        color: 'var(--muted)',
                        textAlign: 'center',
                        marginTop: '.5rem',
                      }}
                    >
                      🔒 Private. No spam. 24h reply.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: '700px' }}>
          <div className="section-label reveal">[02] Open To</div>
          <h2 className="sr-only">Open To</h2>
          <div className="open-to-grid reveal rd1">
            {OPEN_TO_ITEMS.map((item) => (
              <div className="proc-card" key={item.title}>
                <div className="proc-num">{item.num}</div>
                <div className="proc-title">{item.title}</div>
                <div className="proc-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer variant="contact" />
    </main>
  );
}