import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase web config — these values identify the project only; they are
// not secrets (unlike a Supabase service-role key) and are safe to ship in
// client bundles. Actual data access is protected by Firestore/Auth
// Security Rules configured in the Firebase console, not by hiding this
// object.
const firebaseConfig = {
  apiKey: 'AIzaSyA_KZGtLaA-fdhiXobnBS3lCTYu_GlfpIw',
  authDomain: 'anitalks2007s.firebaseapp.com',
  projectId: 'anitalks2007s',
  storageBucket: 'anitalks2007s.firebasestorage.app',
  messagingSenderId: '917943827253',
  appId: '1:917943827253:web:6a7fa1dd0a594b0c222a7c',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
