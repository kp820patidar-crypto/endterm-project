// src/contexts/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isMockConfig } from '../config/firebase';
import { logIn, logOut, signUp } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Listen to Firebase auth state (or mock state)
  useEffect(() => {
    if (isMockConfig) {
      const stored = localStorage.getItem('mockUser');
      if (stored) setUser(JSON.parse(stored));
      setLoading(false);
      return () => {};
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async (email, password) => {
    setAuthError(null);
    try {
      const u = await logIn(email, password);
      setUser(u);
      return u;
    } catch (err) {
      const msg = friendlyError(err.code);
      setAuthError(msg);
      throw new Error(msg);
    }
  };

  const signup = async (email, password, displayName) => {
    setAuthError(null);
    try {
      const u = await signUp(email, password, displayName);
      setUser(u);
      return u;
    } catch (err) {
      const msg = friendlyError(err.code);
      setAuthError(msg);
      throw new Error(msg);
    }
  };

  const logout = async () => {
    await logOut();
    setUser(null);
  };

  const value = { user, loading, authError, login, signup, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

function friendlyError(code) {
  const map = {
    'auth/user-not-found':      'No account found with this email.',
    'auth/wrong-password':      'Incorrect password. Please try again.',
    'auth/email-already-in-use':'An account with this email already exists.',
    'auth/weak-password':       'Password must be at least 6 characters.',
    'auth/invalid-email':       'Please enter a valid email address.',
    'auth/too-many-requests':   'Too many attempts. Please wait before trying again.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  };
  return map[code] || 'An unexpected error occurred. Please try again.';
}
