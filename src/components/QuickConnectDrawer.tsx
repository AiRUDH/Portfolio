import { useEffect, useState } from 'react';
import { QUICK_REPLIES, SITE_META } from '../data/siteData';

interface QuickConnectDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function QuickConnectDrawer({ open, onClose }: QuickConnectDrawerProps) {
  const [selectedId, setSelectedId] = useState<string>(QUICK_REPLIES[0].id);

  const activeReply = QUICK_REPLIES.find((r) => r.id === selectedId) ?? QUICK_REPLIES[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const whatsappHref = `https://wa.me/919897470837?text=${encodeURIComponent(activeReply.message)}`;
  const mailHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(activeReply.subject)}&body=${encodeURIComponent(activeReply.message)}`;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if ('vibrate' in navigator) navigator.vibrate(6);
  };

  return (
    <div
      className={`qc-root${open ? ' open' : ''}`}
      aria-hidden={!open}
    >
      <div className="qc-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="qc-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qc-title"
      >
        <div className="qc-handle" aria-hidden="true" />

        <div className="qc-header">
          <div className="qc-identity">
            <span className="qc-avatar" aria-hidden="true">
              Ai
            </span>
            <div>
              <div className="qc-name" id="qc-title">
                AiRUDH<span>™</span>
              </div>
              <div className="qc-status">
                <span className="status-dot-live" aria-hidden="true" />
                Available Worldwide · Replies Fast
              </div>
            </div>
          </div>

          <button
            type="button"
            className="qc-close"
            onClick={onClose}
            aria-label="Close quick connect"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="qc-thread">
          <div className="qc-bubble qc-bubble-in">
            Pick a quick reply to pre-fill a direct message to Anirudh.
          </div>

          <div className="qc-chips" role="group" aria-label="Quick reply topics">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply.id}
                type="button"
                className={`qc-chip${reply.id === activeReply.id ? ' active' : ''}`}
                aria-pressed={reply.id === activeReply.id}
                onClick={() => handleSelect(reply.id)}
              >
                {reply.label}
              </button>
            ))}
          </div>

          <div className="qc-bubble qc-bubble-out" aria-live="polite">
            <span className="qc-draft-label">Ready to send</span>
            <p>{activeReply.message}</p>
          </div>
        </div>

        <div className="qc-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="qc-btn qc-btn-primary"
            onClick={onClose}
          >
            WhatsApp ↗
          </a>
          <a
            href={mailHref}
            className="qc-btn qc-btn-secondary"
            onClick={onClose}
          >
            Email ↗
          </a>
        </div>
      </div>
    </div>
  );
}
