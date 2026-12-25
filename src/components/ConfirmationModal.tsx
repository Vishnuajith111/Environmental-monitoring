import React, { useEffect } from 'react';

interface ConfirmationModalProps {
  title?: string;
  message: React.ReactNode;
  okLabel?: string;
  variant?: 'success' | 'warning';
  onClose: () => void;
}

/** Safely render plain strings containing optional <b>...</b> bold tags without innerHTML. */
function renderSafeMessage(message: React.ReactNode): React.ReactNode {
  if (typeof message !== 'string') return message;
  const parts = message.split(/(<b>[\s\S]*?<\/b>)/gi);
  if (parts.length === 1) return message;
  return parts.map((part, idx) => {
    const m = /^<b>([\s\S]*?)<\/b>$/i.exec(part);
    if (m) {
      return <strong key={idx}>{m[1]}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  title,
  message,
  okLabel = 'OK',
  variant = 'success',
  onClose,
}) => {
  const isWarn = variant === 'warning';
  const heading = title || (isWarn ? 'Validation Alert' : 'Confirmation Message');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="li-ov"
      role="dialog"
      aria-modal="true"
      aria-labelledby="li-confirm-title"
      onClick={onClose}
    >
      <div className="li-modal li-modal-confirm" onClick={(e) => e.stopPropagation()}>
        <div className={`li-modal-hd li-confirm-hd${isWarn ? ' li-confirm-hd-warn' : ''}`}>
          <h3 id="li-confirm-title">{heading}</h3>
        </div>

        <div className="li-modal-bd li-confirm-bd">
          <div className="li-confirm-row">
            {isWarn ? (
              <svg
                className="li-confirm-badge"
                viewBox="0 0 48 48"
                width="44"
                height="44"
                aria-hidden="true"
              >
                <path
                  fill="#f59e0b"
                  d="M24 5 45 41a2 2 0 0 1-1.7 3H4.7A2 2 0 0 1 3 41L24 5z"
                />
                <path
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  d="M24 18v11"
                />
                <circle cx="24" cy="36" r="2.6" fill="#ffffff" />
              </svg>
            ) : (
              <svg
                className="li-confirm-badge"
                viewBox="0 0 48 48"
                width="44"
                height="44"
                aria-hidden="true"
              >
                <path
                  fill="#00c7b1"
                  d="M24 2.5 29.4 6l6.4-.8 2.9 5.7 5.7 2.9-.8 6.4L47 25.5l-3.4 5.3.8 6.4-5.7 2.9-2.9 5.7-6.4-.8L24 48l-5.4-3.5-6.4.8-2.9-5.7-5.7-2.9.8-6.4L1 25.5l3.4-5.3-.8-6.4 5.7-2.9 2.9-5.7 6.4.8z"
                  transform="scale(0.92) translate(2 0)"
                />
                <path
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 24.5l5.4 5.4 11-11.4"
                />
              </svg>
            )}
            <div className="li-confirm-text">{renderSafeMessage(message)}</div>
          </div>
        </div>

        <div className="li-modal-ft li-confirm-ft">
          <button
            type="button"
            className={`li-btn-ok${isWarn ? ' li-btn-ok-warn' : ''}`}
            onClick={onClose}
            autoFocus
          >
            {okLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
