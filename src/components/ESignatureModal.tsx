import React, { useEffect, useState } from 'react';
import { EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getRoleLabel } from '../services/rbac';
import type { UserProfileDoc } from '../types/rbac';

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

  const [meaning, setMeaning] = useState(defaultMeaning);
  const [comments, setComments] = useState('');
  const [password, setPassword] = useState('');
  const [attestation, setAttestation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel, submitting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError('No active authenticated session. Please sign in again.');
      return;
    }
    if (!meaning.trim()) {
      setError('Signature meaning is required.');
      return;
    }
    if (requireReason && !comments.trim()) {
      setError(`${reasonLabel} is required.`);
      return;
    }

    setSubmitting(true);
    try {
      if (hasPasswordProvider) {
        if (!password) {
          setError('Enter your account password to re-authenticate this signature.');
          setSubmitting(false);
          return;
        }
        const credential = EmailAuthProvider.credential(user.email || actor.email, password);
        await reauthenticateWithCredential(user, credential);
      } else {
        const expected = (actor.email || '').trim().toLowerCase();
        const typed = attestation.trim().toLowerCase();
        if (typed !== 'sign' && typed !== expected) {
          setError('Type SIGN or your email address to confirm this electronic signature.');
          setSubmitting(false);
          return;
        }
      }

      await onConfirm({
        meaning: meaning.trim(),
        comments: comments.trim(),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to apply electronic signature.';
      if (msg.includes('wrong-password') || msg.includes('invalid-credential')) {
        setError('Re-authentication failed. Please verify your password.');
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
      onClick={() => {
        if (!submitting) onCancel();
      }}
    >
      <div className="li-modal li-modal-esign" onClick={(e) => e.stopPropagation()}>
        <div className="li-modal-hd">
          <h3 id="li-esign-title">{title}</h3>
          <button
            type="button"
            className="li-modal-close"
            aria-label="Close"
            onClick={onCancel}
            disabled={submitting}
          >
            &times;
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)}>
          <div className="li-modal-bd">
            {error && <div className="li-modal-err">{error}</div>}

            <div className="li-esign-field">
              <label className="li-esign-lbl" htmlFor="li-esign-remark">
                {reasonLabel}
              </label>
              <textarea
                id="li-esign-remark"
                className="li-esign-input"
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Enter remark for change"
                required={requireReason}
                autoFocus
              />
            </div>

            <div className="li-esign-row">
              <div className="li-esign-field">
                <label className="li-esign-lbl" htmlFor="li-esign-meaning">
                  Signature Meaning
                </label>
                <select
                  id="li-esign-meaning"
                  className="li-esign-input"
                  value={meaning}
                  onChange={(e) => setMeaning(e.target.value)}
                  required
                >
                  <option value={defaultMeaning}>{defaultMeaning}</option>
                  <option value="Reviewed for technical accuracy and completeness">
                    Reviewed for technical accuracy and completeness
                  </option>
                  <option value="Approved and locked as controlled record">
                    Approved and locked as controlled record
                  </option>
                  <option value="Rejected with documented justification">
                    Rejected with documented justification
                  </option>
                  <option value="Controlled revision initiated">
                    Controlled revision initiated
                  </option>
                </select>
              </div>

              {hasPasswordProvider ? (
                <div className="li-esign-field">
                  <label className="li-esign-lbl" htmlFor="li-esign-pwd">
                    Password
                  </label>
                  <input
                    id="li-esign-pwd"
                    type="password"
                    className="li-esign-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="current-password"
                    required
                  />
                </div>
              ) : (
                <div className="li-esign-field">
                  <label className="li-esign-lbl" htmlFor="li-esign-attest">
                    Type SIGN to Confirm
                  </label>
                  <input
                    id="li-esign-attest"
                    type="text"
                    className="li-esign-input"
                    value={attestation}
                    onChange={(e) => setAttestation(e.target.value)}
                    placeholder="SIGN"
                    required
                  />
                </div>
              )}
            </div>

            <div className="li-esign-meta">
              <span><b>Record:</b> {entitySummary}</span>
              <span><b>Signer:</b> {actor.displayName} ({getRoleLabel(actor.role)})</span>
            </div>
          </div>

          <div className="li-modal-ft">
            <button
              type="button"
              className="li-btn-cancel"
              onClick={onCancel}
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
