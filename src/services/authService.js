// src/services/authService.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, isMockConfig } from '../config/firebase';

export async function signUp(email, password, displayName) {
  if (isMockConfig) {
    const user = { uid: 'mock-' + Date.now(), email, displayName };
    localStorage.setItem('mockUser', JSON.stringify(user));
    const users = JSON.parse(localStorage.getItem('mock_users') || '{}');
    users[user.uid] = { ...user, createdAt: Date.now(), activeRole: null };
    localStorage.setItem('mock_users', JSON.stringify(users));
    await new Promise(r => setTimeout(r, 800)); // simulate network
    return user;
  }

  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName });
  await setDoc(doc(db, 'users', cred.user.uid), {
    uid:         cred.user.uid,
    email,
    displayName,
    createdAt:   serverTimestamp(),
    activeRole:  null,
  });
  return cred.user;
}

export async function logIn(email, password) {
  if (isMockConfig) {
    // In mock mode, we just let them log back in with their last mock user
    const stored = JSON.parse(localStorage.getItem('mockUser'));
    const user = stored || { uid: 'mock-1', email, displayName: 'Test User' };
    localStorage.setItem('mockUser', JSON.stringify(user));
    await new Promise(r => setTimeout(r, 800));
    return user;
  }

  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logOut() {
  if (isMockConfig) {
    localStorage.removeItem('mockUser');
    return;
  }
  await signOut(auth);
}
