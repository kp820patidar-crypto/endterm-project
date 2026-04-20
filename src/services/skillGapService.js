// src/services/skillGapService.js
import { doc, setDoc, getDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db, isMockConfig } from '../config/firebase';

const COL = 'skillGaps';

/** Save or update a skill gap assessment */
export async function saveSkillGap(uid, targetRole, selfAssessedSkills, learningPlan) {
  if (isMockConfig) {
    const gaps = JSON.parse(localStorage.getItem('mock_gaps') || '{}');
    gaps[uid] = { uid, targetRole, selfAssessedSkills, learningPlan, updatedAt: Date.now() };
    localStorage.setItem('mock_gaps', JSON.stringify(gaps));
    return;
  }

  const ref = doc(db, COL, uid);
  await setDoc(ref, {
    uid,
    targetRole,
    selfAssessedSkills,
    learningPlan,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

/** Fetch a user's skill gap document */
export async function fetchSkillGap(uid) {
  if (isMockConfig) {
    const gaps = JSON.parse(localStorage.getItem('mock_gaps') || '{}');
    return gaps[uid] || null;
  }

  const snap = await getDoc(doc(db, COL, uid));
  return snap.exists() ? snap.data() : null;
}

/** Delete a user's skill gap (and their learning plan) */
export async function deleteSkillGap(uid) {
  if (isMockConfig) {
    const gaps = JSON.parse(localStorage.getItem('mock_gaps') || '{}');
    delete gaps[uid];
    localStorage.setItem('mock_gaps', JSON.stringify(gaps));
    return;
  }

  await deleteDoc(doc(db, COL, uid));
}
