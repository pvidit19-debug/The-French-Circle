import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { initializeFirestore, doc, setDoc, getDoc, collection, addDoc, getDocs, query, where, deleteDoc } from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";
import { Milestone, MilestoneComment } from "../types";

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Firestore with custom database ID and long-polling for iframe/sandbox capability
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, firebaseConfig.firestoreDatabaseId);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Provider Config
export const googleProvider = new GoogleAuthProvider();

// Error logger for Firestore
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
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
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// High level Sign In & Sign Out Helpers
export async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Create/update user document in Firestore to persist student metrics
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        userId: user.uid,
        email: user.email || "",
        displayName: user.displayName || "Cher Student",
        photoURL: user.photoURL || "",
        points: 120,
        streakDays: 4,
        role: "elite",
        createdAt: new Date().toISOString(),
      });
    }
    return user;
  } catch (error) {
    console.error("Google Auth Error:", error);
    throw error;
  }
}

export async function logoutUser() {
  await signOut(auth);
}

// Fetch user profile from firestore
export async function getUserProfile(userId: string) {
  try {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return userSnap.data();
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${userId}`);
  }
}

// Save/update points
export async function updatePointsInDB(userId: string, addedPoints: number, currentPoints: number) {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, { points: currentPoints + addedPoints }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
  }
}

// Bookings helpers
export async function createBooking(userId: string, bookingData: { tutorName: string; sessionDate: string; sessionTime: string; notes: string }) {
  try {
    const colRef = collection(db, "bookings");
    const docRef = await addDoc(colRef, {
      userId,
      ...bookingData,
      status: "booked",
      createdAt: new Date().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "bookings");
  }
}

export async function getUserBookings(userId: string) {
  try {
    const colRef = collection(db, "bookings");
    const q = query(colRef, where("userId", "==", userId));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "bookings");
  }
}

export async function cancelBookingInDB(bookingId: string) {
  try {
    const docRef = doc(db, "bookings", bookingId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `bookings/${bookingId}`);
  }
}

// Course Enrollment helpers
export async function enrollInCourse(userId: string, courseId: string, academicTier: string) {
  try {
    const colRef = collection(db, "courses");
    const q = query(colRef, where("userId", "==", userId), where("courseId", "==", courseId));
    const snap = await getDocs(q);
    
    if (snap.empty) {
      await addDoc(colRef, {
        userId,
        courseId,
        academicTier,
        enrolledAt: new Date().toISOString()
      });
      return true;
    }
    return false;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "courses");
  }
}

export async function getUserCourses(userId: string) {
  try {
    const colRef = collection(db, "courses");
    const q = query(colRef, where("userId", "==", userId));
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data().courseId);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "courses");
  }
}

// Milestone Management helper functions
export async function createMilestoneInDB(milestoneData: Omit<Milestone, "id" | "likes" | "comments" | "createdAt">) {
  try {
    const colRef = collection(db, "milestones");
    const docRef = doc(colRef);
    const id = docRef.id;
    const fullMilestone: Milestone = {
      ...milestoneData,
      id,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
    };
    await setDoc(docRef, fullMilestone);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "milestones");
  }
}

export async function updateMilestoneLikesInDB(milestoneId: string, likes: string[]) {
  try {
    const docRef = doc(db, "milestones", milestoneId);
    await setDoc(docRef, { likes }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `milestones/${milestoneId}`);
  }
}

export async function updateMilestoneCommentsInDB(milestoneId: string, comments: MilestoneComment[]) {
  try {
    const docRef = doc(db, "milestones", milestoneId);
    await setDoc(docRef, { comments }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `milestones/${milestoneId}`);
  }
}

export async function deleteMilestoneInDB(milestoneId: string) {
  try {
    const docRef = doc(db, "milestones", milestoneId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `milestones/${milestoneId}`);
  }
}

export async function editMilestoneInDB(milestoneId: string, title: string, description: string, category: string, badge: string) {
  try {
    const docRef = doc(db, "milestones", milestoneId);
    await setDoc(docRef, { title, description, category, badge }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `milestones/${milestoneId}`);
  }
}
