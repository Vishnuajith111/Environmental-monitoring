import React from 'react';
import { getRoleLabel } from '../services/rbac';
import type { UserProfileDoc } from '../types/rbac';

interface AccessPendingViewProps {
  uid: string;
  email: string;
  emailVerified: boolean;
  profile: UserProfileDoc | null;
  busy: boolean;
  notice: string | null;
  error: string | null;
  onResendVerification: () => void;
  onRefresh: () => void;
  onSignOut: () => void;
}

export const AccessPendingView: React.FC<AccessPendingViewProps> = ({
  uid,
  email,
  emailVerified,
  profile,
  busy,
  notice,
  error,
  onResendVerification,
  onRefresh,
  onSignOut,
}) => {
  const status = profile?.status ?? 'pending';
  const roleLabel = getRoleLabel(profile?.role);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#f2f4f6',
        padding: 24,
      }}
    >
      <div
        style={{
          width: 'min(560px, 95vw)',
          background: '#fff',
          border: '1px solid #dfe4ea',
          borderTop: '4px solid #124f6d',
          borderRadius: 4,
          padding: 24,
        }}
      >
        <h2 style={{ margin: '0 0 8px', color: '#124f6d' }}>
          {!emailVerified
            ? 'Email Verification Required'
            : status === 'suspended'
              ? 'Account Suspended'
              : status === 'inactive'
                ? 'Account Inactive'
                : 'Account Pending Role Assignment'}
        </h2>
        <p style={{ margin: '0 0 14px', color: '#445', lineHeight: 1.5, fontSize: 13.5 }}>
          {!emailVerified
            ? 'Please verify your email address before accessing Environmental Monitoring records.'
            : 'Your account has been registered securely with no privileged access. An Administrator must activate your account and assign a role (Administrator, QA, QC Microbiology, Sampling Personnel, Reviewer, or Approver).'}
        </p>

        <div className="kv" style={{ background: '#f6f8fa', padding: 12, borderRadius: 3, marginBottom: 14 }}>
          <div className="kvi"><b>Email</b><span>{email}</span></div>
          <div className="kvi"><b>User UID</b><span style={{ fontFamily: 'monospace', fontSize: 12 }}>{uid}</span></div>
          <div className="kvi"><b>Email Verified</b><span>{emailVerified ? 'Yes' : 'No'}</span></div>
          <div className="kvi"><b>Role</b><span>{roleLabel}</span></div>
          <div className="kvi"><b>Status</b><span style={{ textTransform: 'capitalize' }}>{status}</span></div>
        </div>

        {notice && (
          <div style={{ background: '#eef7f1', borderLeft: '4px solid #1e8a2e', padding: '8px 12px', marginBottom: 12, fontSize: 13 }}>
            {notice}
          </div>
        )}
        {error && (
          <div style={{ background: '#fdf2f2', borderLeft: '4px solid #c92a2a', padding: '8px 12px', marginBottom: 12, fontSize: 13 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {!emailVerified && (
            <button type="button" className="btn" disabled={busy} onClick={onResendVerification}>
              Resend Verification Email
            </button>
          )}
          <button type="button" className="btn o" disabled={busy} onClick={onRefresh}>
            {busy ? 'Checking…' : 'Refresh Status'}
          </button>
          <button type="button" className="btn g" onClick={onSignOut}>
            Sign Out
          </button>
        </div>

        {emailVerified && status === 'pending' && (
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #e9ecf0', fontSize: 12, color: '#68737f', lineHeight: 1.5 }}>
            <b>First-time Administrator setup:</b> In Firebase Console → Cloud Firestore, create an
            empty document at <code>admins/{uid}</code> (or update{' '}
            <code>userProfiles/{uid}</code> with <code>role: &quot;administrator&quot;</code> and{' '}
            <code>status: &quot;active&quot;</code>), then click <b>Refresh Status</b>. No user
            accounts or passwords are hardcoded in the application.
          </div>
        )}
      </div>
    </div>
  );
};
