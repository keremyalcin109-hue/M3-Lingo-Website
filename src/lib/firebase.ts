import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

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

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export interface CloudLearnerProfile {
  uid: string;
  displayName: string;
  programMode: 'standard' | 'cyd';
  primaryTrackId: string;
  secondaryTrackId: string;
  dailyGoalLessons: number;
  xp: number;
  streak: number;
  hearts: number;
  mascotShape: string;
  mascotThemeId: string;
  mascotMood: string;
  completedIds: string[];
  classCode: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuth(
  callback: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function fetchCloudProfile(
  uid: string
): Promise<CloudLearnerProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as CloudLearnerProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudProfile(
  uid: string,
  payload: Omit<CloudLearnerProfile, 'uid' | 'createdAt' | 'updatedAt'>
): Promise<void> {
  const path = `users/${uid}`;
  const docRef = doc(db, 'users', uid);

  const sanitized: Omit<CloudLearnerProfile, 'createdAt' | 'updatedAt'> = {
    uid: uid.slice(0, 128),
    displayName: (payload.displayName.trim() || 'Öğrenci').slice(0, 80),
    programMode: payload.programMode === 'cyd' ? 'cyd' : 'standard',
    primaryTrackId: payload.primaryTrackId.slice(0, 40),
    secondaryTrackId:
      payload.programMode === 'cyd'
        ? payload.secondaryTrackId.slice(0, 40)
        : '',
    dailyGoalLessons: Math.min(10, Math.max(1, Math.round(payload.dailyGoalLessons))),
    xp: Math.min(1000000, Math.max(0, Math.round(payload.xp))),
    streak: Math.min(10000, Math.max(0, Math.round(payload.streak))),
    hearts: Math.min(3, Math.max(1, Math.round(payload.hearts))),
    mascotShape: payload.mascotShape.slice(0, 24),
    mascotThemeId: payload.mascotThemeId.slice(0, 24),
    mascotMood: payload.mascotMood.slice(0, 24),
    completedIds: payload.completedIds
      .slice(0, 500)
      .map((id) => id.slice(0, 64)),
    classCode: payload.classCode.slice(0, 24),
  };

  try {
    const existingSnap = await getDoc(docRef);
    if (!existingSnap.exists()) {
      await setDoc(docRef, {
        ...sanitized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        displayName: sanitized.displayName,
        programMode: sanitized.programMode,
        primaryTrackId: sanitized.primaryTrackId,
        secondaryTrackId: sanitized.secondaryTrackId,
        dailyGoalLessons: sanitized.dailyGoalLessons,
        xp: sanitized.xp,
        streak: sanitized.streak,
        hearts: sanitized.hearts,
        mascotShape: sanitized.mascotShape,
        mascotThemeId: sanitized.mascotThemeId,
        mascotMood: sanitized.mascotMood,
        completedIds: sanitized.completedIds,
        classCode: sanitized.classCode,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
