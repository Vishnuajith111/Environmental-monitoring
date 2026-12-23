import React, { useState } from 'react';
import { LabIconicsLogo } from './LabIconicsLogo';
import { MicrobiologyScene } from './MicrobiologyScene';

interface AuthGateProps {
  loading: boolean;
  error: string | null;
  notice: string | null;
  onSignInEmail: (email: string, password: string) => void;
  onRegisterEmail: (displayName: string, email: string, password: string) => void;
  onResetPassword: (email: string) => void;
  onSignInGoogle: () => void;
}

type AuthMode = 'login' | 'register' | 'reset';

export const AuthGate: React.FC<AuthGateProps> = ({
  loading,
  error,
  notice,
  onSignInEmail,
  onRegisterEmail,
  onResetPassword,
  onSignInGoogle,
}) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [displayName, setDisplayName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const trimmed = identifier.trim();
    if (!trimmed) {
      setLocalError(
        mode === 'reset'
          ? 'Please enter your email address or username.'
          : 'Please enter your username or email address.'
      );
      return;
    }
    if (mode === 'reset') {
      onResetPassword(trimmed);
      return;
    }
    if (!trimmed.includes('@') && !/^[a-zA-Z0-9._-]{3,32}$/.test(trimmed)) {
      setLocalError('Username must be 3–32 characters using letters, numbers, ".", "-", or "_".');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'register') {
      if (!displayName.trim()) {
        setLocalError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setLocalError('Password and Confirm Password do not match.');
        return;
      }
      onRegisterEmail(displayName, trimmed, password);
      return;
    }
    onSignInEmail(trimmed, password);
  };

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setConfirmPassword('');
    setLocalError(null);
  };

  const shownError = localError || error;

  return (
    <div className="em-login">
      <div className="em-login-bg" aria-hidden="true">
        <div className="em-login-horizon" />
        <MicrobiologyScene />
        <div className="em-login-scrim" />
      </div>

      <div className="em-login-panel">
        <div className="em-login-brand">
          <LabIconicsLogo size={36} />
          <span className="em-login-wordmark">LAB ICONICS LIMS-ELN</span>
        </div>
        <div className="em-login-version">
          Version - <span>3.0</span>
        </div>

        {shownError && (
          <div className="em-login-alert err" role="alert">
            {shownError}
          </div>
        )}

        {notice && (
          <div className="em-login-alert ok" role="status">
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {mode === 'register' && (
            <div className="em-field">
              <label htmlFor="em-name">Full Name</label>
              <div className="em-input-wrap">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z" />
                </svg>
                <input
                  id="em-name"
                  className="em-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="em-field">
            <label htmlFor="em-email">
              {mode === 'register' ? 'User Name (or Email)' : 'User Name / Email'}
            </label>
            <div className="em-input-wrap">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z" />
              </svg>
              <input
                id="em-email"
                className="em-input"
                type="text"
                autoComplete="username"
                placeholder={mode === 'register' ? 'e.g. rahul.k (no email needed)' : 'Username or name@gmail.com'}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>
          </div>

          {mode !== 'reset' && (
            <div className="em-field">
              <label htmlFor="em-password">Password</label>
              <div className="em-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                  <circle cx="8" cy="12" r="4" />
                  <path d="M12 12h9M17 12v3M20 12v2.5" strokeLinecap="round" />
                </svg>
                <input
                  id="em-password"
                  className="em-input"
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div className="em-field">
              <label htmlFor="em-confirm-password">Confirm Password</label>
              <div className="em-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                  <circle cx="8" cy="12" r="4" />
                  <path d="M12 12h9M17 12v3M20 12v2.5" strokeLinecap="round" />
                </svg>
                <input
                  id="em-confirm-password"
                  className="em-input"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="em-submit-row">
            <button type="submit" className="em-btn-primary" disabled={loading}>
              {loading
                ? 'Please wait…'
                : mode === 'login'
                  ? 'Sign in'
                  : mode === 'register'
                    ? 'Create Account'
                    : 'Request Reset'}
            </button>
          </div>
        </form>

        <div className="em-links-row">
          {mode === 'login' ? (
            <>
              <button type="button" className="em-link" onClick={() => switchMode('register')}>
                Create Account
              </button>
              <button type="button" className="em-link" onClick={() => switchMode('reset')}>
                Reset Password
              </button>
            </>
          ) : mode === 'register' ? (
            <>
              <button type="button" className="em-link" onClick={() => switchMode('login')}>
                Back to Sign in
              </button>
              <button type="button" className="em-link" onClick={() => switchMode('reset')}>
                Reset Password
              </button>
            </>
          ) : (
            <>
              <button type="button" className="em-link" onClick={() => switchMode('login')}>
                Back to Sign in
              </button>
              <button type="button" className="em-link" onClick={() => switchMode('register')}>
                Create Account
              </button>
            </>
          )}
        </div>

        {mode !== 'reset' && (
          <>
            <div className="em-divider">
              <span>or</span>
            </div>
            <button
              type="button"
              className="em-btn-google"
              disabled={loading}
              onClick={onSignInGoogle}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Continue with Google (Admin / Gmail)</span>
            </button>
          </>
        )}

        {mode === 'register' && (
          <p className="em-reg-note">
            New accounts start as <strong>Pending</strong> until approved by a Gmail Administrator.
            Username-only accounts can hold standard roles only (Administrator access requires a
            verified Gmail account).
          </p>
        )}
      </div>

      <div className="em-login-foot">
        <span>Role-Based Access Control</span>
        <span>Firebase Auth · Cloud Firestore · asia-south1 (Mumbai)</span>
      </div>
    </div>
  );
};
