import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCSawrsbpGnHqoKxqaeN5KrNTQ0GBS-F30",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "photographyworlds-2c934.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "photographyworlds-2c934",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "photographyworlds-2c934.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "92666207202",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:92666207202:web:2f443dd14ecdc95620b7bb",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-T355X4TVB4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (Database)
const db = getFirestore(app);

// Initialize Auth
const auth = getAuth(app);

// Initialize Storage (for photo uploads, etc.)
const storage = getStorage(app);

// Initialize Analytics (checking for browser support/cookies availability)
let analytics: ReturnType<typeof getAnalytics> | null = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
}).catch((err) => {
  console.warn("Firebase Analytics is not supported in this environment:", err);
});

export { app, db, auth, storage, analytics };
