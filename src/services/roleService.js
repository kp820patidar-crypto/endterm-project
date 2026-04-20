// src/services/roleService.js
import {
  collection, getDocs, doc, getDoc, setDoc, query, orderBy,
} from 'firebase/firestore';
import { db, isMockConfig } from '../config/firebase';
import { rolesData } from '../data/rolesData';

const ROLES_COLLECTION = 'roles';

export async function seedRolesIfEmpty() {
  if (isMockConfig) return; // skip in mock mode
  const snap = await getDocs(collection(db, ROLES_COLLECTION));
  if (!snap.empty) return;
  const writes = rolesData.map((role) =>
    setDoc(doc(db, ROLES_COLLECTION, role.roleId), role)
  );
  await Promise.all(writes);
}

export async function fetchRoles() {
  if (isMockConfig) return rolesData;
  try {
    await seedRolesIfEmpty();
    const snap = await getDocs(query(collection(db, ROLES_COLLECTION)));
    if (snap.empty) return rolesData;
    return snap.docs.map((d) => ({ roleId: d.id, ...d.data() }));
  } catch {
    return rolesData;
  }
}

export async function fetchRole(roleId) {
  if (!isMockConfig) {
    try {
      const ref  = doc(db, ROLES_COLLECTION, roleId);
      const snap = await getDoc(ref);
      if (snap.exists()) return { roleId: snap.id, ...snap.data() };
    } catch { /* ignore */ }
  }
  return rolesData.find((r) => r.roleId === roleId) || null;
}

export async function setUserActiveRole(uid, roleId) {
  if (isMockConfig) {
    const users = JSON.parse(localStorage.getItem('mock_users') || '{}');
    if (!users[uid]) users[uid] = { uid };
    users[uid].activeRole = roleId;
    localStorage.setItem('mock_users', JSON.stringify(users));
    return;
  }
  await setDoc(doc(db, 'users', uid), { activeRole: roleId }, { merge: true });
}

export async function fetchUserDoc(uid) {
  if (isMockConfig) {
    const users = JSON.parse(localStorage.getItem('mock_users') || '{}');
    return users[uid] || null;
  }
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}
