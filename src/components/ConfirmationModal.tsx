import React, { useEffect } from 'react';

interface ConfirmationModalProps {
  title?: string;
  message: React.ReactNode;
  okLabel?: string;
  onClose: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  title = 'Confirmation Message',
  message,
  okLabel = 'OK',
  onClose,
}) => {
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
        <div className="li-modal-hd">
          <h3 id="li-confirm-title">{title}</h3>
        </div>

        <div className="li-modal-bd">
          <div className="li-confirm-row">
            <svg
              className="li-confirm-badge"
              viewBox="0 0 48 48"
              width="38"
              height="38"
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
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 24.5l5.2 5.2 10.6-11.2"
              />
            </svg>
            <div className="li-confirm-text">{message}</div>
          </div>
        </div>

        <div className="li-modal-ft">
          <button type="button" className="li-btn-ok" onClick={onClose} autoFocus>
            {okLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
