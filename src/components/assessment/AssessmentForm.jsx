// src/components/assessment/AssessmentForm.jsx
import { useState, useCallback, useMemo } from 'react';
import { useNavigate }    from 'react-router-dom';
import { useUserProfile } from '../../contexts/UserProfileContext';
import SkillSlider        from './SkillSlider';
import Button             from '../ui/Button';
import toast              from 'react-hot-toast';

export default function AssessmentForm() {
  const { activeRole, skillGap, submitAssessment } = useUserProfile();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  // Build initial values from existing assessment or default to 0
  const initialValues = useMemo(() => {
    if (!activeRole) return {};
    const existing = {};
    skillGap?.selfAssessedSkills?.forEach((s) => { existing[s.name] = s.currentLevel; });
    return activeRole.requiredSkills.reduce((acc, s) => {
      acc[s.name] = existing[s.name] ?? 0;
      return acc;
    }, {});
  }, [activeRole, skillGap]);

  const [values, setValues] = useState(initialValues);

  // useCallback: stable handler passed down to each SkillSlider
  const handleSliderChange = useCallback((skillName, val) => {
    setValues((prev) => ({ ...prev, [skillName]: val }));
  }, []);

  // Progress summary memoized
  const summary = useMemo(() => {
    const total    = activeRole?.requiredSkills.length || 0;
    const assessed = Object.values(values).filter((v) => v > 0).length;
    const avgPct   = total
      ? Math.round(Object.values(values).reduce((s, v) => s + v, 0) / (total * 5) * 100)
      : 0;
    return { total, assessed, avgPct };
  }, [values, activeRole]);

  if (!activeRole) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-400 text-lg mb-4">No role selected yet.</p>
        <Button variant="primary" onClick={() => navigate('/roles')}>Choose a Role</Button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await submitAssessment(values);
      toast.success('Assessment saved! Generating your skill gap report…');
      navigate('/analysis');
    } catch {
      toast.error('Failed to save assessment. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Header info */}
      <div className="glass-strong rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeRole.color} flex items-center justify-center text-2xl shadow-lg`}>
            {activeRole.icon}
          </div>
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold">{activeRole.title}</h3>
            <p className="text-slate-400 text-sm">Rate your current level for each skill (0 = none, 5 = expert)</p>
          </div>
          {/* Progress pill */}
          <div className="text-right">
            <div className="text-2xl font-bold gradient-text">{summary.avgPct}%</div>
            <div className="text-xs text-slate-400">{summary.assessed}/{summary.total} assessed</div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="progress-bar mt-4">
          <div className="progress-bar-fill" style={{ width: `${summary.avgPct}%` }} />
        </div>
      </div>

      {/* Skill category groups */}
      {groupByCategory(activeRole.requiredSkills).map(([category, skills]) => (
        <div key={category}>
          <h4 className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
            {category}
          </h4>
          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <SkillSlider
                key={skill.name}
                skill={skill}
                value={values[skill.name] ?? 0}
                onChange={handleSliderChange}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Submit */}
      <div className="flex justify-between items-center pt-4 border-t border-white/5">
        <Button variant="ghost" type="button" onClick={() => navigate('/roles')}>← Back to Roles</Button>
        <Button variant="primary" size="lg" type="submit" loading={saving}>
          Generate Skill Gap Analysis →
        </Button>
      </div>
    </form>
  );
}

function groupByCategory(skills) {
  const map = {};
  skills.forEach((s) => {
    if (!map[s.category]) map[s.category] = [];
    map[s.category].push(s);
  });
  return Object.entries(map);
}
