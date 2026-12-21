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
  checkBootstrapAdminMarker,
  ensureUserProfileDoc,
  writeAuditTrailEntry,
} from '../services/firestoreService';
import type { UserProfileDoc } from '../types/rbac';

function mapAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password') || raw.includes('auth/user-not-found')) {
    return 'Invalid email or password.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists.';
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
    await testConnection();
    const [loadedProfile, bootstrapMarker] = await Promise.all([
      ensureUserProfileDoc(nextUser),
      nextUser.emailVerified ? checkBootstrapAdminMarker(nextUser.uid) : Promise.resolve(false),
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

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setBusy(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      const msg = mapAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const registerWithEmail = useCallback(
    async (displayName: string, email: string, password: string) => {
      setBusy(true);
      setAuthError(null);
      setAuthNotice(null);
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (displayName.trim()) {
          await updateProfile(cred.user, { displayName: displayName.trim().slice(0, 120) });
        }
        await sendEmailVerification(cred.user);
        setAuthNotice(
          'Account created. A verification link was sent to your email address. An Administrator must also activate your role.'
        );
      } catch (err) {
        const msg = mapAuthError(err);
        if (msg) setAuthError(msg);
      } finally {
        setBusy(false);
      }
    },
    []
  );

  const resetPassword = useCallback(async (email: string) => {
    setBusy(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await sendPasswordResetEmail(auth, email.trim());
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
    if (profile && profile.status === 'active' && auth.currentUser?.emailVerified) {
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
