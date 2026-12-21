import React, { useEffect } from 'react';

export interface ModalShellProps {
  title: string;
  size?: 'default' | 'confirm' | 'esign';
  onClose?: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export const ModalShell: React.FC<ModalShellProps> = ({
  title,
  size = 'default',
  onClose,
  footer,
  children,
}) => {
  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const sizeClass =
    size === 'confirm'
      ? 'li-modal-confirm'
      : size === 'esign'
        ? 'li-modal-esign'
        : '';

  return (
    <div
      className="li-ov"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`li-modal ${sizeClass}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="li-modal-hd">
          <h3>{title}</h3>
          {onClose && (
            <button
              type="button"
              className="li-modal-close"
              aria-label="Close"
              onClick={onClose}
            >
              &times;
            </button>
          )}
        </div>
        <div className="li-modal-bd">{children}</div>
        {footer && <div className="li-modal-ft">{footer}</div>}
      </div>
    </div>
  );
};
