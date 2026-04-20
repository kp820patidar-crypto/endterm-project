// src/services/socialService.js
import {
  collection, doc, addDoc, getDocs, getDoc,
  updateDoc, arrayUnion, serverTimestamp, query, orderBy,
} from 'firebase/firestore';
import { db, isMockConfig } from '../config/firebase';

const COL = 'groups';

/** Fetch all public groups */
export async function fetchGroups() {
  if (isMockConfig) {
    const groups = JSON.parse(localStorage.getItem('mock_groups') || '[]');
    return groups.sort((a, b) => b.createdAt - a.createdAt);
  }

  const snap = await getDocs(query(collection(db, COL), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => ({ groupId: d.id, ...d.data() }));
}

/** Create a new group */
export async function createGroup(uid, displayName, name, description) {
  if (isMockConfig) {
    const groups = JSON.parse(localStorage.getItem('mock_groups') || '[]');
    const groupId = 'group-' + Date.now();
    groups.push({
      groupId,
      name,
      description,
      members: [uid],
      memberNames: [displayName],
      createdBy: uid,
      createdAt: Date.now(),
    });
    localStorage.setItem('mock_groups', JSON.stringify(groups));
    return groupId;
  }

  const ref = await addDoc(collection(db, COL), {
    name,
    description,
    members:     [uid],
    memberNames: [displayName],
    createdBy:   uid,
    createdAt:   serverTimestamp(),
  });
  return ref.id;
}

/** Join an existing group */
export async function joinGroup(groupId, uid, displayName) {
  if (isMockConfig) {
    const groups = JSON.parse(localStorage.getItem('mock_groups') || '[]');
    const g = groups.find(x => x.groupId === groupId);
    if (g && !g.members.includes(uid)) {
      g.members.push(uid);
      g.memberNames.push(displayName);
      localStorage.setItem('mock_groups', JSON.stringify(groups));
    }
    return;
  }

  const ref = doc(db, COL, groupId);
  await updateDoc(ref, {
    members:     arrayUnion(uid),
    memberNames: arrayUnion(displayName),
  });
}

/** Fetch a single group */
export async function fetchGroup(groupId) {
  if (isMockConfig) {
    const groups = JSON.parse(localStorage.getItem('mock_groups') || '[]');
    return groups.find(x => x.groupId === groupId) || null;
  }

  const snap = await getDoc(doc(db, COL, groupId));
  return snap.exists() ? { groupId: snap.id, ...snap.data() } : null;
}
