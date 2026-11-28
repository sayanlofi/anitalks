// Thin wrappers around Firebase Authentication so Login/Register/
// ForgotPassword stay focused on UI/validation. Also responsible for
// creating/updating the matching Firestore "profiles" document, since
// Firebase Auth itself only stores uid/email/displayName/photoURL — all
// AniTalks-specific profile fields (username, bio, role, etc.) live in
// Firestore, keyed by the Firebase Auth uid.

import {
  type AuthError,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import { doc, getDoc, getDocs, limit as fsLimit, query, serverTimestamp, setDoc, where, collection } from 'firebase/firestore';
import { auth, db } from './firebase';

const profilesCol = collection(db, 'profiles');

export function mapAuthError(err: unknown): string {
  const code = (err as AuthError)?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export async function isUsernameTaken(username: string): Promise<boolean> {
  const snap = await getDocs(query(profilesCol, where('username', '==', username), fsLimit(1)));
  return !snap.empty;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signUpWithEmail(email: string, password: string, username: string): Promise<User> {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(profilesCol, cred.user.uid), {
    username,
    display_name: username,
    avatar_url: null,
    bio: '',
    role: 'member',
    created_at: serverTimestamp(),
  });
  await sendEmailVerification(cred.user).catch(() => {});
  return cred.user;
}

export async function signInWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, new GoogleAuthProvider());
  const profileRef = doc(profilesCol, cred.user.uid);
  const existing = await getDoc(profileRef);
  if (!existing.exists()) {
    const base = (cred.user.email?.split('@')[0] || 'member').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 15) || 'member';
    const username = `${base}${cred.user.uid.slice(0, 5)}`;
    await setDoc(profileRef, {
      username,
      display_name: cred.user.displayName || username,
      avatar_url: cred.user.photoURL || null,
      bio: '',
      role: 'member',
      created_at: serverTimestamp(),
    });
  }
  return cred.user;
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}
