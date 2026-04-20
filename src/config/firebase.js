// src/config/firebase.js
// -------------------------------------------------------
// Replace the firebaseConfig object below with your own
// Firebase project credentials.
// Get them from: https://console.firebase.google.com
//   → Project Settings → General → Your apps → Firebase SDK snippet
// -------------------------------------------------------

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // TODO: Replace these with your real project credentials from the Firebase Console
  apiKey:            "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain:        "your-project.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project.appspot.com",
  messagingSenderId: "000000000000",
  appId:             "1:000000000000:web:xxxxxxxxxxxxxxxxxxxxxxxx",
};

export const isMockConfig = firebaseConfig.apiKey.includes('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');

if (isMockConfig) {
  console.error(
    "%c🚨 FIREBASE NOT CONFIGURED 🚨\n" +
    "You are using the placeholder firebaseConfig.\n" +
    "Authentication and Firestore will fail with 400 Bad Request.\n" +
    "Please update src/config/firebase.js with your real Firebase credentials.",
    "color: #f87171; font-weight: bold; font-size: 14px;"
  );
}

const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);

// Simple test function attached to window for debugging in browser console
window.testFirebaseAuth = async (email, password) => {
  console.log('Testing Firebase Auth connection to:', firebaseConfig.projectId);
  try {
    const { createUserWithEmailAndPassword } = await import('firebase/auth');
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    console.log('✅ Success! User created:', cred.user.uid);
    return cred;
  } catch (error) {
    console.error('❌ Firebase Auth Error:');
    console.error('Code:', error.code);
    console.error('Message:', error.message);
    if (error.code === 'auth/operation-not-allowed') {
      console.error('💡 Hint: You need to enable Email/Password sign-in in the Firebase Console!');
    } else if (error.code === 'auth/invalid-api-key') {
      console.error('💡 Hint: Your API key is invalid. Did you copy it correctly from Project Settings > Web App?');
    }
  }
};

export default app;
