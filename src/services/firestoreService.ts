import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { AccountStatus, ActiveRole, UserProfileDoc } from '../types/rbac';
import { db, handleFirestoreError, OperationType } from './firebase';

export interface SystemConfigValue {
  industry?: string;
  [key: string]: unknown;
}

const VALID_INDUSTRIES = new Set([
  'General',
  'Pharmaceutical',
  'Food & Beverage',
  'Cosmetics & Personal Care',
  'Medical Devices',
  'Water & Environmental',
]);

const VALID_ROLES = [
  'pending',
  'administrator',
  'qa',
  'qc_microbiology',
  'sampling_personnel',
  'reviewer',
  'approver',
] as const;

function clampStr(raw: unknown, maxLen: number, fallback = ''): string {
  const value = String(raw ?? fallback).trim();
  return value.length > maxLen ? value.slice(0, maxLen) : value;
}

/**
 * Ensures a userProfile document exists in `/userProfiles/{uid}`.
 * Self-registration strictly creates `role: 'pending'` and `status: 'pending'`.
 * No passwords or sensitive credentials are ever written to Firestore.
 */
export async function ensureUserProfileDoc(user: User): Promise<UserProfileDoc> {
  const path = `userProfiles/${user.uid}`;
  const ref = doc(db, 'userProfiles', user.uid);
  const displayName = clampStr(
    user.displayName || user.email?.split('@')[0] || 'User',
    120,
    'User'
  );
  const email = clampStr(user.email || '', 254);
  const photoURL = user.photoURL ? clampStr(user.photoURL, 500) : undefined;

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const payload: Record<string, unknown> = {
        uid: user.uid,
        email,
        displayName,
        role: 'pending',
        status: 'pending',
        createdBy: user.uid,
        createdDate: serverTimestamp(),
        modifiedBy: user.uid,
        modifiedDate: serverTimestamp(),
      };
      if (photoURL) payload.photoURL = photoURL;
      await setDoc(ref, payload);
      return {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        role: 'pending',
        status: 'pending',
        createdBy: user.uid,
        createdDate: null,
        modifiedBy: user.uid,
        modifiedDate: null,
      };
    }

    const existing = snap.data() as UserProfileDoc;

    // Update displayName/photoURL only when changed (quota-efficient, never touches role/status)
    const nextPhoto = photoURL ?? existing.photoURL;
    if (existing.displayName !== displayName || (photoURL && existing.photoURL !== photoURL)) {
      const updates: Record<string, unknown> = {
        displayName,
        modifiedBy: user.uid,
        modifiedDate: serverTimestamp(),
      };
      if (nextPhoto) updates.photoURL = nextPhoto;
      await updateDoc(ref, updates);
    }

    return {
      ...existing,
      displayName,
      photoURL: nextPhoto,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function checkBootstrapAdminMarker(uid: string): Promise<boolean> {
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function listUserProfiles(): Promise<UserProfileDoc[]> {
  const path = 'userProfiles';
  try {
    const q = query(collection(db, path), where('role', 'in', [...VALID_ROLES]), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserProfileDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateUserRoleAndStatus(
  actor: UserProfileDoc,
  target: UserProfileDoc,
  updates: {
    role: ActiveRole;
    status: AccountStatus;
    department?: string;
    employeeId?: string;
    reason: string;
  }
): Promise<void> {
  const path = `userProfiles/${target.uid}`;
  try {
    const payload: Record<string, unknown> = {
      role: updates.role,
      status: updates.status,
      modifiedBy: actor.uid,
      modifiedDate: serverTimestamp(),
    };
    if (updates.department !== undefined) {
      payload.department = clampStr(updates.department, 100, '');
    }
    if (updates.employeeId !== undefined) {
      payload.employeeId = clampStr(updates.employeeId, 40, '');
    }
    await updateDoc(doc(db, 'userProfiles', target.uid), payload);

    await writeAuditTrailEntry(actor, {
      entityType: 'userProfiles',
      entityId: target.uid,
      action: 'UpdateRoleAndStatus',
      summary: `Updated ${target.email}: role ${target.role} -> ${updates.role}, status ${target.status} -> ${updates.status}`,
      reason: clampStr(updates.reason, 500, 'Administrative access update'),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function writeAuditTrailEntry(
  actor: UserProfileDoc,
  entry: {
    entityType: string;
    entityId: string;
    action: string;
    summary: string;
    reason?: string;
  }
): Promise<void> {
  const path = 'auditTrail';
  try {
    const payload: Record<string, unknown> = {
      entityType: clampStr(entry.entityType, 60, 'System'),
      entityId: clampStr(entry.entityId, 128, 'system'),
      action: clampStr(entry.action, 80, 'Event'),
      summary: clampStr(entry.summary, 1000, ''),
      actorUid: actor.uid,
      actorEmail: clampStr(actor.email, 254),
      actorRole: clampStr(actor.role, 40, 'pending'),
      timestamp: serverTimestamp(),
    };
    if (entry.reason) payload.reason = clampStr(entry.reason, 500);
    await addDoc(collection(db, path), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadSystemIndustryConfig(): Promise<string | null> {
  const path = 'systemConfigurations/industry_profile';
  try {
    const snap = await getDoc(doc(db, 'systemConfigurations', 'industry_profile'));
    if (!snap.exists()) return null;
    const val = (snap.data()?.value as SystemConfigValue | undefined)?.industry;
    return typeof val === 'string' && VALID_INDUSTRIES.has(val) ? val : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSystemIndustryConfig(
  actor: UserProfileDoc,
  industry: string
): Promise<void> {
  if (!VALID_INDUSTRIES.has(industry)) return;
  const path = 'systemConfigurations/industry_profile';
  const ref = doc(db, 'systemConfigurations', 'industry_profile');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        configKey: 'industry_profile',
        category: 'workspace',
        description: 'Active industry profile for Environmental Monitoring state options.',
        value: { industry },
        createdBy: actor.uid,
        createdDate: serverTimestamp(),
        modifiedBy: actor.uid,
        modifiedDate: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        value: { industry },
        modifiedBy: actor.uid,
        modifiedDate: serverTimestamp(),
      });
    }
    await writeAuditTrailEntry(actor, {
      entityType: 'systemConfigurations',
      entityId: 'industry_profile',
      action: 'UpdateIndustryProfile',
      summary: `Changed system industry profile to ${industry}`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function listRecentAuditTrail(): Promise<Array<Record<string, unknown>>> {
  const path = 'auditTrail';
  try {
    const q = query(collection(db, path), where('actorRole', 'in', [...VALID_ROLES]), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
