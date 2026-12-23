import { useCallback, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, googleProvider, testConnection } from '../services/firebase';
import {
  extractUsername,
  isGmailEmail,
  isUsernameAccountEmail,
  isValidUsername,
  toAuthEmail,
} from '../services/authIdentity';
import {
  checkBootstrapAdminMarker,
  ensureUserProfileDoc,
  writeAuditTrailEntry,
} from '../services/firestoreService';
import type { UserProfileDoc } from '../types/rbac';

function mapAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password') || raw.includes('auth/user-not-found')) {
    return 'Invalid username/email or password.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'That username or email is already registered.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Password must be at least 6 characters long.';
  }
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not yet enabled in Firebase Console (Authentication → Sign-in method → Email/Password).';
  }
  if (raw.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (raw.includes('popup-closed-by-user')) {
    return '';
  }
  const lower = raw.toLowerCase();
  if (
    lower.includes('the client is offline') ||
    lower.includes('could not reach cloud firestore') ||
    lower.includes('code=unavailable') ||
    lower.includes('network-request-failed')
  ) {
    return 'Unable to reach the server right now. Check your internet connection and click Refresh Status to retry.';
  }
  return raw;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [isBootstrapAdmin, setIsBootstrapAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadProfileForUser = useCallback(async (nextUser: User) => {
    void testConnection();
    const eligibleForBootstrap =
      nextUser.emailVerified && isGmailEmail(nextUser.email);
    const [loadedProfile, bootstrapMarker] = await Promise.all([
      ensureUserProfileDoc(nextUser),
      eligibleForBootstrap ? checkBootstrapAdminMarker(nextUser.uid) : Promise.resolve(false),
    ]);
    setProfile(loadedProfile);
    setIsBootstrapAdmin(bootstrapMarker);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);
      if (!nextUser) {
        setProfile(null);
        setIsBootstrapAdmin(false);
        setAuthReady(true);
        return;
      }

      try {
        await loadProfileForUser(nextUser);
      } catch (err) {
        setAuthError(mapAuthError(err) || 'Unable to load user profile.');
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, [loadProfileForUser]);

  const signInWithEmail = useCallback(async (identifier: string, password: string) => {
    setBusy(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const trimmed = identifier.trim();
      if (!trimmed.includes('@') && !isValidUsername(trimmed)) {
        setAuthError('Enter a valid username (3–32 characters: letters, numbers, dot, dash, underscore) or email address.');
        return;
      }
      const authEmail = toAuthEmail(trimmed);
      await signInWithEmailAndPassword(auth, authEmail, password);
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const registerWithEmail = useCallback(
    async (displayName: string, identifier: string, password: string) => {
      setBusy(true);
      setAuthError(null);
      setAuthNotice(null);
      try {
        const trimmed = identifier.trim();
        const usernameOnly = !trimmed.includes('@');
        if (usernameOnly && !isValidUsername(trimmed)) {
          setAuthError('Username must be 3–32 characters using letters, numbers, ".", "-", or "_".');
          return;
        }
        const authEmail = toAuthEmail(trimmed);
        const cred = await createUserWithEmailAndPassword(auth, authEmail, password);
        if (displayName.trim()) {
          await updateProfile(cred.user, { displayName: displayName.trim().slice(0, 120) });
        }
        const updatedProfile = await ensureUserProfileDoc(cred.user);
        setProfile(updatedProfile);

        if (usernameOnly) {
          setAuthNotice(
            `Account created for username "${extractUsername(authEmail)}". An Administrator (Gmail) must approve and assign your role before you can enter.`
          );
        } else {
          await sendEmailVerification(cred.user);
          setAuthNotice(
            'Account created. A verification link was sent to your email address. An Administrator must also activate your role.'
          );
        }
      } catch (err) {
        const msg = mapAuthError(err);
        if (msg) setAuthError(msg);
      } finally {
        setBusy(false);
      }
    },
    []
  );

  const resetPassword = useCallback(async (identifier: string) => {
    setBusy(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      const trimmed = identifier.trim();
      if (!trimmed.includes('@') || isUsernameAccountEmail(trimmed)) {
        setAuthNotice(
          'Username-only accounts do not have a registered email for self-service password reset. Please contact a Gmail Administrator for assistance.'
        );
        return;
      }
      await sendPasswordResetEmail(auth, trimmed);
      setAuthNotice('Password reset instructions have been sent to your email.');
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const resendVerification = useCallback(async () => {
    if (!auth.currentUser) return;
    setBusy(true);
    setAuthError(null);
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthNotice('Verification email sent. Check your inbox and click Refresh Status.');
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    if (!auth.currentUser) return;
    setBusy(true);
    setAuthError(null);
    try {
      await reload(auth.currentUser);
      setUser(auth.currentUser);
      await loadProfileForUser(auth.currentUser);
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, [loadProfileForUser]);

  const signInWithGoogle = useCallback(async () => {
    setBusy(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    const canLogSignOut =
      profile &&
      profile.status === 'active' &&
      (isUsernameAccountEmail(auth.currentUser?.email) || auth.currentUser?.emailVerified);
    if (canLogSignOut) {
      try {
        await writeAuditTrailEntry(profile, {
          entityType: 'userProfiles',
          entityId: profile.uid,
          action: 'UserSignOut',
          summary: `User ${profile.email} signed out.`,
        });
      } catch {
        // never block logout on audit write error
      }
    }
    await signOut(auth);
    setProfile(null);
    setIsBootstrapAdmin(false);
    setAuthNotice(null);
    setAuthError(null);
  }, [profile]);

  const effectiveRole =
    isBootstrapAdmin && profile?.role === 'pending' ? 'administrator' : profile?.role;
  const effectiveStatus =
    isBootstrapAdmin && profile?.status === 'pending' ? 'active' : profile?.status;

  return {
    user,
    profile: profile
      ? {
          ...profile,
          role: effectiveRole ?? profile.role,
          status: effectiveStatus ?? profile.status,
        }
      : null,
    isBootstrapAdmin,
    authReady,
    busy,
    authError,
    authNotice,
    signInWithEmail,
    registerWithEmail,
    resetPassword,
    resendVerification,
    refreshSession,
    signInWithGoogle,
    signOutUser,
  };
}
