import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { auth } from '../services/firebase';
import type { UserProfileDoc } from '../types/rbac';

const DEFAULT_REMARKS = [
  'Reviewed and verified as per SOP',
  'Approved for release',
  'Initial record creation',
  'Data updated as per procedure',
  'Verified for accuracy and completeness',
  'Rejected for re-entry / correction',
  'Authorized reprint requested',
  'Authorized environmental monitoring action',
];

interface ESignatureModalProps {
  actor: UserProfileDoc;
  title?: string;
  entitySummary: string;
  defaultMeaning: string;
  requireReason?: boolean;
  reasonLabel?: string;
  confirmLabel?: string;
  onConfirm: (payload: { meaning: string; comments: string }) => Promise<void>;
  onCancel: () => void;
}

export const ESignatureModal: React.FC<ESignatureModalProps> = ({
  actor,
  title = 'Electronic Signature',
  entitySummary,
  defaultMeaning,
  requireReason = true,
  reasonLabel = 'Remark for Change',
  confirmLabel = 'Sign',
  onConfirm,
  onCancel,
}) => {
  const user = auth.currentUser;
  const hasPasswordProvider = Boolean(
    user?.providerData.some((p) => p.providerId === 'password')
  );

  const [selectedRemark, setSelectedRemark] = useState('');
  const [comments, setComments] = useState('');
  const [password, setPassword] = useState('');
  const [attestation, setAttestation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remarkError, setRemarkError] = useState<string | null>(null);
  const [secretError, setSecretError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
  }, []);

  const safeCancel = useCallback(
    (e?: React.MouseEvent | KeyboardEvent) => {
      e?.preventDefault();
      e?.stopPropagation();
      if (submitting || cancelledRef.current) return;
      cancelledRef.current = true;
      onCancel();
    },
    [onCancel, submitting]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        safeCancel(e);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeCancel, submitting]);

  const handleAddDefaultRemark = () => {
    if (!selectedRemark) return;
    setComments((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return selectedRemark;
      if (trimmed.includes(selectedRemark)) return prev;
      return `${trimmed}\n${selectedRemark}`;
    });
    setSelectedRemark('');
    setRemarkError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setRemarkError(null);
    setSecretError(null);

    if (!user) {
      setError('No active authenticated session. Please sign in again.');
      return;
    }

    let invalid = false;
    if (requireReason && !comments.trim()) {
      setRemarkError('Please enter Remark for Change.');
      invalid = true;
    }

    if (hasPasswordProvider) {
      if (!password) {
        setSecretError('Please enter your Password to sign.');
        invalid = true;
      }
    } else {
      const expected = (actor.email || '').trim().toLowerCase();
      const typed = attestation.trim().toLowerCase();
      if (typed !== 'sign' && typed !== expected) {
        setSecretError('Please type SIGN or your email address to confirm.');
        invalid = true;
      }
    }

    if (invalid || cancelledRef.current) return;

    setSubmitting(true);
    try {
      if (hasPasswordProvider) {
        const credential = EmailAuthProvider.credential(user.email || actor.email, password);
        await reauthenticateWithCredential(user, credential);
      }

      if (cancelledRef.current) return;

      await onConfirm({
        meaning: (defaultMeaning || 'Authorized Environmental Monitoring action').trim(),
        comments: comments.trim(),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to apply electronic signature.';
      if (msg.includes('wrong-password') || msg.includes('invalid-credential')) {
        setSecretError('Incorrect password. Please enter your valid password.');
      } else {
        setError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="li-ov"
      role="dialog"
      aria-modal="true"
      aria-labelledby="li-esign-title"
      onClick={safeCancel}
    >
      <div className="li-modal li-modal-esign" onClick={(e) => e.stopPropagation()}>
        <div className="li-modal-hd li-esign-hd">
          <h3 id="li-esign-title">{title}</h3>
          <button
            type="button"
            className="li-modal-close"
            aria-label="Close"
            onClick={safeCancel}
            disabled={submitting}
          >
            &times;
          </button>
        </div>

        <form noValidate onSubmit={(e) => void handleSubmit(e)}>
          <div className="li-modal-bd li-esign-bd">
            {error && <div className="li-modal-err">{error}</div>}

            <div className="li-esign-sec-hd">{reasonLabel}</div>

            <div className="li-esign-def-row">
              <div className="li-esign-sel-wrap">
                <select
                  aria-label="Default Remark"
                  className="li-esign-sel"
                  value={selectedRemark}
                  onChange={(e) => setSelectedRemark(e.target.value)}
                >
                  <option value="">Default Remark</option>
                  {DEFAULT_REMARKS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <span className="li-esign-sel-chev" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </div>
              <button
                type="button"
                className="li-esign-add-btn"
                onClick={handleAddDefaultRemark}
                disabled={submitting}
              >
                Add
              </button>
            </div>

            <div className="li-esign-field">
              <textarea
                id="li-esign-remark"
                aria-label="Add Remark"
                className={`li-esign-textarea${remarkError ? ' li-esign-in-err' : ''}`}
                rows={2}
                value={comments}
                onChange={(e) => {
                  setComments(e.target.value);
                  if (remarkError) setRemarkError(null);
                }}
                placeholder="Add Remark"
                required={requireReason}
              />
              {remarkError && <div className="li-esign-ferr">{remarkError}</div>}
            </div>

            <div className="li-esign-notice">
              An electronic signature is required to complete this operation. Please Sign Off.
            </div>

            <div className="li-esign-icon-input li-esign-readonly">
              <span className="li-esign-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z" />
                </svg>
              </span>
              <input
                type="text"
                className="li-esign-bare-input"
                value={actor.displayName}
                readOnly
                tabIndex={-1}
                aria-label="Signer"
              />
            </div>

            {hasPasswordProvider ? (
              <div className="li-esign-icon-wrap">
                <div className={`li-esign-icon-input${secretError ? ' li-esign-in-err' : ''}`}>
                  <span className="li-esign-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M7 14a3 3 0 1 1 2.83-4H22v3h-2v2h-3v-2h-2v2h-2v-2h-3.17A3 3 0 0 1 7 14Zm0-4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                    </svg>
                  </span>
                  <input
                    id="li-esign-pwd"
                    type="password"
                    className="li-esign-bare-input"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (secretError) setSecretError(null);
                    }}
                    placeholder="Password"
                    autoComplete="current-password"
                    required
                    autoFocus
                  />
                </div>
                {secretError && <div className="li-esign-ferr">{secretError}</div>}
              </div>
            ) : (
              <div className="li-esign-icon-wrap">
                <div className={`li-esign-icon-input${secretError ? ' li-esign-in-err' : ''}`}>
                  <span className="li-esign-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M7 14a3 3 0 1 1 2.83-4H22v3h-2v2h-3v-2h-2v2h-2v-2h-3.17A3 3 0 0 1 7 14Zm0-4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                    </svg>
                  </span>
                  <input
                    id="li-esign-attest"
                    type="text"
                    className="li-esign-bare-input"
                    value={attestation}
                    onChange={(e) => {
                      setAttestation(e.target.value);
                      if (secretError) setSecretError(null);
                    }}
                    placeholder="Type SIGN or your email to confirm"
                    required
                    autoFocus
                  />
                </div>
                {secretError && <div className="li-esign-ferr">{secretError}</div>}
              </div>
            )}

            {entitySummary && (
              <div className="li-esign-sub">{entitySummary}</div>
            )}
          </div>

          <div className="li-modal-ft li-esign-ft">
            <button
              type="button"
              className="li-btn-cancel"
              onClick={safeCancel}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="li-btn-sign" disabled={submitting}>
              {submitting ? 'Signing...' : confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
