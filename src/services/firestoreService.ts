import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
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

    // Keep the PII-free active in-charge displayName directory synchronized
    try {
      await syncActiveInchargeDirectory(actor);
    } catch {
      // Non-fatal; directory will also resync on next admin session load
    }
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

/* ---------- PII-free Active Monitoring In-charge Directory ---------- */

export async function syncActiveInchargeDirectory(
  actor: UserProfileDoc,
  profiles?: UserProfileDoc[]
): Promise<string[]> {
  const path = 'systemConfigurations/incharge_directory';
  const ref = doc(db, 'systemConfigurations', 'incharge_directory');
  try {
    const list = profiles ?? (await listUserProfiles());
    const names = Array.from(
      new Set(
        list
          .filter((p) => p.status === 'active' && p.role !== 'pending')
          .map((p) => clampStr(p.displayName, 120))
          .filter(Boolean)
      )
    ).slice(0, 200);

    const snap = await getDoc(ref);
    const valuePayload = {
      names,
      updatedAtIso: new Date().toISOString(),
    };

    if (!snap.exists()) {
      await setDoc(ref, {
        configKey: 'incharge_directory',
        category: 'directory',
        description: 'Display names of active users available for Monitoring In-charge assignment.',
        value: valuePayload,
        createdBy: actor.uid,
        createdDate: serverTimestamp(),
        modifiedBy: actor.uid,
        modifiedDate: serverTimestamp(),
      });
    } else {
      const existingNames = Array.isArray(snap.data()?.value?.names)
        ? (snap.data().value.names as string[])
        : [];
      const changed =
        existingNames.length !== names.length ||
        existingNames.some((n, i) => n !== names[i]);
      if (changed) {
        await updateDoc(ref, {
          value: valuePayload,
          modifiedBy: actor.uid,
          modifiedDate: serverTimestamp(),
        });
      }
    }
    return names;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadActiveInchargeDirectory(): Promise<string[]> {
  const path = 'systemConfigurations/incharge_directory';
  try {
    const snap = await getDoc(doc(db, 'systemConfigurations', 'incharge_directory'));
    if (!snap.exists()) return [];
    const raw = snap.data()?.value?.names;
    if (!Array.isArray(raw)) return [];
    return Array.from(
      new Set(raw.map((x) => clampStr(x, 120)).filter(Boolean))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

/* ---------- Direct Firestore Sync: EM Masters (Grades, Locations) & Schedules ---------- */

const VALID_MASTER_STATUSES = [
  'Active',
  'Inactive',
  'Pending Approval',
  'Reverted',
  'Approved',
  'Rejected',
  'Draft',
] as const;

const VALID_SCHED_STATUSES = [
  'Active',
  'On Hold',
  'Disabled',
  'Terminated',
  'Inactive',
  'Pending Approval',
  'Approved',
  'Rejected',
  'Draft',
] as const;

const INCHARGE_MAP_RECORD_ID = '__incharge_map__';
const emSyncCache = new Map<string, string>();
let lastEmLoadCache: { ts: number; data: EmMastersAndSchedules } | null = null;
let lastAdminRecordsCache: { ts: number; data: EmAdminRecordSummary[] } | null = null;
const READ_CACHE_TTL_MS = 30_000;

function invalidateEmReadCaches(): void {
  lastEmLoadCache = null;
  lastAdminRecordsCache = null;
}

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function toSafeDocId(rawId: string): string {
  const source = String(rawId ?? '').trim() || 'record';
  const encoded = source.replace(/[^a-zA-Z0-9-]/g, (ch) => `_X${ch.charCodeAt(0).toString(16)}_`);
  if (encoded.length <= 110) return encoded;
  return `${encoded.slice(0, 96)}_H${fnv1aHex(source)}`;
}

function normalizeEmStatus(raw: unknown, allowed: readonly string[], fallback = 'Active'): string {
  const candidate = clampStr(raw, 40, fallback);
  return allowed.includes(candidate) ? candidate : fallback;
}

export interface EmMastersAndSchedules {
  grades: Array<Record<string, unknown>>;
  locs: Array<Record<string, unknown>>;
  scheds: Array<Record<string, unknown>>;
  incharge: Record<string, string>;
}

export async function loadEmMastersAndSchedules(force = false): Promise<EmMastersAndSchedules> {
  if (!force && lastEmLoadCache && Date.now() - lastEmLoadCache.ts < READ_CACHE_TTL_MS) {
    return lastEmLoadCache.data;
  }

  const result: EmMastersAndSchedules = {
    grades: [],
    locs: [],
    scheds: [],
    incharge: {},
  };

  try {
    const [gradeSnap, locSnap, schedSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, 'emGrades'),
          where('status', 'in', [...VALID_MASTER_STATUSES]),
          limit(200)
        )
      ),
      getDocs(
        query(
          collection(db, 'emLocations'),
          where('status', 'in', [...VALID_MASTER_STATUSES]),
          limit(300)
        )
      ),
      getDocs(
        query(
          collection(db, 'emSchedules'),
          where('status', 'in', [...VALID_SCHED_STATUSES]),
          limit(300)
        )
      ),
    ]);

    gradeSnap.docs.forEach((d) => {
      const json = d.data()?.payloadJson;
      if (typeof json !== 'string') return;
      try {
        const parsed = JSON.parse(json) as Record<string, unknown>;
        if (parsed && typeof parsed.id === 'string') {
          result.grades.push(parsed);
          emSyncCache.set(`emGrades/${d.id}`, json);
        }
      } catch {
        // Skip malformed document payload
      }
    });

    locSnap.docs.forEach((d) => {
      const json = d.data()?.payloadJson;
      if (typeof json !== 'string') return;
      try {
        const parsed = JSON.parse(json) as Record<string, unknown>;
        if (parsed && typeof parsed.id === 'string') {
          result.locs.push(parsed);
          emSyncCache.set(`emLocations/${d.id}`, json);
        }
      } catch {
        // Skip malformed document payload
      }
    });

    schedSnap.docs.forEach((d) => {
      const data = d.data();
      const json = data?.payloadJson;
      if (typeof json !== 'string') return;
      try {
        const parsed = JSON.parse(json) as Record<string, unknown>;
        if (data?.recordId === INCHARGE_MAP_RECORD_ID && parsed && typeof parsed === 'object') {
          result.incharge = parsed as Record<string, string>;
          emSyncCache.set(`emSchedules/${d.id}`, json);
        } else if (parsed && typeof parsed.id === 'string') {
          result.scheds.push(parsed);
          emSyncCache.set(`emSchedules/${d.id}`, json);
        }
      } catch {
        // Skip malformed document payload
      }
    });

    lastEmLoadCache = { ts: Date.now(), data: result };
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'emGrades|emLocations|emSchedules');
  }
}

async function upsertEmRecord(
  colName: 'emGrades' | 'emLocations' | 'emSchedules',
  actor: UserProfileDoc,
  recordId: string,
  status: string,
  payloadJson: string
): Promise<boolean> {
  if (payloadJson.length < 2 || payloadJson.length > 120000) return false;
  const docId = toSafeDocId(recordId);
  const cacheKey = `${colName}/${docId}`;
  if (emSyncCache.get(cacheKey) === payloadJson) return false;

  const ref = doc(db, colName, docId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        recordId: clampStr(recordId, 200),
        docKey: docId,
        status,
        payloadJson,
        createdBy: actor.uid,
        createdDate: serverTimestamp(),
        modifiedBy: actor.uid,
        modifiedDate: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        docKey: docId,
        status,
        payloadJson,
        modifiedBy: actor.uid,
        modifiedDate: serverTimestamp(),
      });
    }
    emSyncCache.set(cacheKey, payloadJson);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${colName}/${docId}`);
  }
}

export async function saveEmMastersAndSchedules(
  actor: UserProfileDoc,
  state: Record<string, unknown>
): Promise<number> {
  if (!['administrator', 'qa'].includes(actor.role) || actor.status !== 'active') {
    return 0;
  }

  const tasks: Array<Promise<boolean>> = [];

  const grades = Array.isArray(state.grades) ? (state.grades as Array<Record<string, unknown>>) : [];
  for (const g of grades) {
    if (!g || typeof g.id !== 'string') continue;
    const status = normalizeEmStatus(g.st, VALID_MASTER_STATUSES, 'Active');
    tasks.push(upsertEmRecord('emGrades', actor, g.id, status, JSON.stringify(g)));
  }

  const locs = Array.isArray(state.locs) ? (state.locs as Array<Record<string, unknown>>) : [];
  for (const l of locs) {
    if (!l || typeof l.id !== 'string') continue;
    const status = normalizeEmStatus(l.st, VALID_MASTER_STATUSES, 'Active');
    tasks.push(upsertEmRecord('emLocations', actor, l.id, status, JSON.stringify(l)));
  }

  const scheds = Array.isArray(state.scheds) ? (state.scheds as Array<Record<string, unknown>>) : [];
  for (const s of scheds) {
    if (!s || typeof s.id !== 'string') continue;
    const status = normalizeEmStatus(s.st, VALID_SCHED_STATUSES, 'Active');
    tasks.push(upsertEmRecord('emSchedules', actor, s.id, status, JSON.stringify(s)));
  }

  if (state.incharge && typeof state.incharge === 'object') {
    const json = JSON.stringify(state.incharge);
    if (json.length <= 120000) {
      tasks.push(upsertEmRecord('emSchedules', actor, INCHARGE_MAP_RECORD_ID, 'Active', json));
    }
  }

  const results = await Promise.all(tasks);
  const writes = results.filter(Boolean).length;
  if (writes > 0) invalidateEmReadCaches();
  return writes;
}

/* ---------- Immutable Electronic Signature & Audit Logger ---------- */

export async function recordEngineSignatureAndAudit(
  actor: UserProfileDoc,
  params: {
    entityType: string;
    entityId: string;
    meaning: string;
    reason?: string;
    summary: string;
  }
): Promise<void> {
  const sigPath = 'electronicSignatures';
  try {
    await addDoc(collection(db, sigPath), {
      entityType: clampStr(params.entityType, 60, 'EnvironmentalMonitoring'),
      entityId: clampStr(params.entityId, 128, 'workspace-action'),
      signerUid: actor.uid,
      signerEmail: clampStr(actor.email, 254),
      signerRole: clampStr(actor.role, 40, 'pending'),
      meaning: clampStr(params.meaning, 200, 'Electronic signature applied'),
      signedDate: serverTimestamp(),
      createdBy: actor.uid,
      createdDate: serverTimestamp(),
    });

    await writeAuditTrailEntry(actor, {
      entityType: params.entityType,
      entityId: params.entityId,
      action: 'ElectronicSignature',
      summary: params.summary,
      reason: params.reason,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, sigPath);
  }
}

/* ---------- Admin Data Management: List & Controlled Delete ---------- */

export type EmCollectionName = 'emGrades' | 'emLocations' | 'emSchedules';

export interface EmAdminRecordSummary {
  collection: EmCollectionName;
  docId: string;
  recordId: string;
  label: string;
  status: string;
}

export async function listEmRecordsForAdmin(force = false): Promise<EmAdminRecordSummary[]> {
  if (!force && lastAdminRecordsCache && Date.now() - lastAdminRecordsCache.ts < READ_CACHE_TTL_MS) {
    return lastAdminRecordsCache.data;
  }

  const rows: EmAdminRecordSummary[] = [];
  try {
    const [gradeSnap, locSnap, schedSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, 'emGrades'),
          where('status', 'in', [...VALID_MASTER_STATUSES]),
          limit(200)
        )
      ),
      getDocs(
        query(
          collection(db, 'emLocations'),
          where('status', 'in', [...VALID_MASTER_STATUSES]),
          limit(300)
        )
      ),
      getDocs(
        query(
          collection(db, 'emSchedules'),
          where('status', 'in', [...VALID_SCHED_STATUSES]),
          limit(300)
        )
      ),
    ]);

    gradeSnap.docs.forEach((d) => {
      const data = d.data();
      let label = String(data.recordId || d.id);
      if (typeof data.payloadJson === 'string') {
        try {
          const parsed = JSON.parse(data.payloadJson) as Record<string, unknown>;
          label = String(parsed.n || parsed.id || label);
        } catch {
          // keep fallback label
        }
      }
      rows.push({
        collection: 'emGrades',
        docId: d.id,
        recordId: String(data.recordId || d.id),
        label,
        status: String(data.status || 'Active'),
      });
    });

    locSnap.docs.forEach((d) => {
      const data = d.data();
      let label = String(data.recordId || d.id);
      if (typeof data.payloadJson === 'string') {
        try {
          const parsed = JSON.parse(data.payloadJson) as Record<string, unknown>;
          const room = typeof parsed.r === 'string' ? parsed.r : '';
          label = room ? `${String(parsed.id || label)} — ${room}` : String(parsed.id || label);
        } catch {
          // keep fallback label
        }
      }
      rows.push({
        collection: 'emLocations',
        docId: d.id,
        recordId: String(data.recordId || d.id),
        label,
        status: String(data.status || 'Active'),
      });
    });

    schedSnap.docs.forEach((d) => {
      const data = d.data();
      if (data.recordId === INCHARGE_MAP_RECORD_ID) return;
      let label = String(data.recordId || d.id);
      if (typeof data.payloadJson === 'string') {
        try {
          const parsed = JSON.parse(data.payloadJson) as Record<string, unknown>;
          const name = typeof parsed.name === 'string' ? parsed.name : '';
          label = name ? `${String(parsed.id || label)} — ${name}` : String(parsed.id || label);
        } catch {
          // keep fallback label
        }
      }
      rows.push({
        collection: 'emSchedules',
        docId: d.id,
        recordId: String(data.recordId || d.id),
        label,
        status: String(data.status || 'Active'),
      });
    });

    lastAdminRecordsCache = { ts: Date.now(), data: rows };
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'emGrades|emLocations|emSchedules');
  }
}

export async function deleteEmRecord(
  actor: UserProfileDoc,
  target: EmAdminRecordSummary,
  params: { meaning: string; reason: string }
): Promise<void> {
  if (actor.role !== 'administrator' || actor.status !== 'active') {
    throw new Error('Administrator permission is required to remove records.');
  }
  const path = `${target.collection}/${target.docId}`;
  try {
    await deleteDoc(doc(db, target.collection, target.docId));
    emSyncCache.delete(path);
    invalidateEmReadCaches();

    await addDoc(collection(db, 'electronicSignatures'), {
      entityType: target.collection,
      entityId: clampStr(target.docId, 128),
      signerUid: actor.uid,
      signerEmail: clampStr(actor.email, 254),
      signerRole: clampStr(actor.role, 40),
      meaning: clampStr(params.meaning, 200, 'Authorized record removal'),
      signedDate: serverTimestamp(),
      createdBy: actor.uid,
      createdDate: serverTimestamp(),
    });

    await writeAuditTrailEntry(actor, {
      entityType: target.collection,
      entityId: clampStr(target.recordId, 128),
      action: 'DeleteRecord',
      summary: `Removed ${target.collection} record "${target.label}" (${target.recordId})`,
      reason: clampStr(params.reason, 500, 'Removed by administrator'),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
