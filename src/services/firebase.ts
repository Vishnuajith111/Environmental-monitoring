import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  memoryLocalCache,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// CRITICAL: Always pass the explicit database ID from firebase-applet-config.json.
// experimentalForceLongPolling uses reliable HTTP long-polling from the first request,
// avoiding WebChannel handshake drops (code=unavailable) inside iframes, proxies, and mobile networks.
function initDb(): Firestore {
  try {
    return initializeFirestore(
      app,
      {
        experimentalForceLongPolling: true,
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    try {
      return initializeFirestore(
        app,
        {
          experimentalForceLongPolling: true,
          localCache: memoryLocalCache(),
        },
        firebaseConfig.firestoreDatabaseId
      );
    } catch {
      return getFirestore(app, firebaseConfig.firestoreDatabaseId);
    }
  }
}

export const db: Firestore = initDb();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const firebaseMeta = {
  projectId: firebaseConfig.projectId,
  databaseId: firebaseConfig.firestoreDatabaseId,
  region: 'asia-south1',
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
let connectionTestInFlight: Promise<boolean> | null = null;

function isOfflineOrUnavailableError(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    code === 'unavailable' ||
    msg.includes('the client is offline') ||
    msg.includes('could not reach cloud firestore')
  );
}

export async function testConnection(): Promise<boolean> {
  if (connectionTested) return true;
  if (connectionTestInFlight) return connectionTestInFlight;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }

  connectionTestInFlight = (async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return false;
      }
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        connectionTested = true;
        return true;
      } catch (error) {
        if (isOfflineOrUnavailableError(error)) {
          if (attempt === 0) {
            await new Promise((resolve) => window.setTimeout(resolve, 1500));
            continue;
          }
          console.warn('Cloud Firestore is currently unreachable; operating with local cache.');
          return false;
        }
        // Missing document or permission error prior to auth still confirms server reachability
        connectionTested = true;
        return true;
      }
    }
    return false;
  })().finally(() => {
    connectionTestInFlight = null;
  });

  return connectionTestInFlight;
}
