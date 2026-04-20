// src/services/progressService.js
import { collection, doc, getDocs, setDoc, query, where, serverTimestamp } from 'firebase/firestore';
import { db, isMockConfig } from '../config/firebase';

const COL = 'progress';

/** Fetch all progress records for a user */
export async function fetchProgress(uid) {
  if (isMockConfig) {
    const list = JSON.parse(localStorage.getItem('mock_progress') || '[]');
    const userProgress = list.filter(p => p.uid === uid);
    const map = {};
    userProgress.forEach(p => { map[p.skillName] = { docId: p.id, ...p }; });
    return map;
  }

  const q    = query(collection(db, COL), where('uid', '==', uid));
  const snap = await getDocs(q);
  const map  = {};
  snap.docs.forEach((d) => {
    const data = d.data();
    map[data.skillName] = { docId: d.id, ...data };
  });
  return map;
}

/** Set/update status for a single skill */
export async function setSkillStatus(uid, skillName, targetRole, status) {
  const id  = `${uid}_${skillName.replace(/\s+/g, '_')}`;

  if (isMockConfig) {
    let list = JSON.parse(localStorage.getItem('mock_progress') || '[]');
    list = list.filter(p => p.id !== id); // remove old entry
    list.push({ id, uid, skillName, targetRole, status, updatedAt: Date.now() });
    localStorage.setItem('mock_progress', JSON.stringify(list));
    return;
  }

  const ref = doc(db, COL, id);
  await setDoc(ref, {
    uid,
    skillName,
    targetRole,
    status,      // 'not_started' | 'learning' | 'completed'
    updatedAt: serverTimestamp(),
  }, { merge: true });
}
