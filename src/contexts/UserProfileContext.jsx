// src/contexts/UserProfileContext.jsx
import {
  createContext, useContext, useEffect, useState, useCallback,
} from 'react';
import { useAuth }              from './AuthContext';
import { fetchUserDoc, fetchRole, setUserActiveRole } from '../services/roleService';
import { fetchSkillGap, saveSkillGap, deleteSkillGap } from '../services/skillGapService';
import { fetchProgress, setSkillStatus }               from '../services/progressService';
import { calculateGaps }                               from '../utils/gapCalculator';
import { generateLearningPlan }                        from '../utils/learningPlanGenerator';

const UserProfileContext = createContext(null);

export function UserProfileProvider({ children }) {
  const { user } = useAuth();

  const [userDoc,      setUserDoc]      = useState(null);
  const [activeRole,   setActiveRole]   = useState(null);     // full role object
  const [skillGap,     setSkillGap]     = useState(null);     // Firestore doc
  const [gaps,         setGaps]         = useState([]);       // computed gaps array
  const [learningPlan, setLearningPlan] = useState([]);       // computed plan
  const [progress,     setProgress]     = useState({});       // { skillName: { status } }
  const [profileLoading, setProfileLoading] = useState(false);

  // Load user profile whenever auth user changes
  useEffect(() => {
    if (!user) {
      setUserDoc(null); setActiveRole(null);
      setSkillGap(null); setGaps([]); setLearningPlan([]); setProgress({});
      return;
    }
    loadProfile();
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadProfile = useCallback(async () => {
    if (!user) return;
    setProfileLoading(true);
    try {
      const [uDoc, sgDoc, prog] = await Promise.all([
        fetchUserDoc(user.uid),
        fetchSkillGap(user.uid),
        fetchProgress(user.uid),
      ]);

      setUserDoc(uDoc);
      setProgress(prog);

      if (sgDoc) {
        setSkillGap(sgDoc);
        const role = await fetchRole(sgDoc.targetRole);
        setActiveRole(role);
        if (role) {
          const selfMap = {};
          sgDoc.selfAssessedSkills.forEach((s) => { selfMap[s.name] = s.currentLevel; });
          setGaps(calculateGaps(role.requiredSkills, selfMap));
          setLearningPlan(generateLearningPlan(calculateGaps(role.requiredSkills, selfMap), role));
        }
      } else if (uDoc?.activeRole) {
        const role = await fetchRole(uDoc.activeRole);
        setActiveRole(role);
      }
    } finally {
      setProfileLoading(false);
    }
  }, [user]);

  /** Select a target role */
  const selectRole = useCallback(async (roleId, roleObj) => {
    if (!user) return;
    await setUserActiveRole(user.uid, roleId);
    setUserDoc((prev) => ({ ...prev, activeRole: roleId }));
    setActiveRole(roleObj);
  }, [user]);

  /** Submit self-assessment */
  const submitAssessment = useCallback(async (selfAssessedMap) => {
    if (!user || !activeRole) return;
    const selfAssessedSkills = activeRole.requiredSkills.map((s) => ({
      name:         s.name,
      currentLevel: selfAssessedMap[s.name] ?? 0,
    }));
    const computedGaps = calculateGaps(activeRole.requiredSkills, selfAssessedMap);
    const plan         = generateLearningPlan(computedGaps, activeRole);

    await saveSkillGap(user.uid, activeRole.roleId, selfAssessedSkills, plan);
    setSkillGap({ uid: user.uid, targetRole: activeRole.roleId, selfAssessedSkills, learningPlan: plan });
    setGaps(computedGaps);
    setLearningPlan(plan);
  }, [user, activeRole]);

  /** Update a single skill's progress status */
  const updateSkillStatus = useCallback(async (skillName, status) => {
    if (!user || !activeRole) return;
    await setSkillStatus(user.uid, skillName, activeRole.roleId, status);
    setProgress((prev) => ({ ...prev, [skillName]: { ...(prev[skillName] || {}), status } }));
  }, [user, activeRole]);

  /** Delete current learning plan */
  const deletePlan = useCallback(async () => {
    if (!user) return;
    await deleteSkillGap(user.uid);
    setSkillGap(null); setGaps([]); setLearningPlan([]);
  }, [user]);

  const value = {
    userDoc, activeRole, skillGap, gaps, learningPlan, progress,
    profileLoading, loadProfile, selectRole, submitAssessment,
    updateSkillStatus, deletePlan,
  };

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) throw new Error('useUserProfile must be inside UserProfileProvider');
  return ctx;
}
