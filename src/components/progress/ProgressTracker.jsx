// src/components/progress/ProgressTracker.jsx
import { useRef, useMemo, useCallback } from 'react';
import { useUserProfile }    from '../../contexts/UserProfileContext';
import { useNavigate }       from 'react-router-dom';
import SkillStatusBadge      from './SkillStatusBadge';
import Button                from '../ui/Button';
import toast                 from 'react-hot-toast';

const STATUSES   = ['not_started', 'learning', 'completed'];
const STATUS_NEXT = { not_started: 'learning', learning: 'completed', completed: 'not_started' };

const COLUMNS = [
  { id: 'not_started', label: 'Not Started', icon: '⬜', color: '#475569' },
  { id: 'learning',    label: 'Learning',    icon: '📖', color: '#6366f1' },
  { id: 'completed',   label: 'Completed',   icon: '✅', color: '#10b981' },
];

export default function ProgressTracker() {
  const { gaps, progress, updateSkillStatus } = useUserProfile();
  const navigate = useNavigate();
  // useRef: scroll container reference for smooth scroll-to-top
  const topRef = useRef(null);

  // useCallback: memoize status toggle handler
  const handleStatusChange = useCallback(async (skillName, newStatus) => {
    try {
      await updateSkillStatus(skillName, newStatus);
      if (newStatus === 'completed') {
        toast.success(`🎉 "${skillName}" marked as completed!`);
        topRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    } catch {
      toast.error('Failed to update status.');
    }
  }, [updateSkillStatus]);

  // useMemo: group gaps by status
  const grouped = useMemo(() => {
    const map = { not_started: [], learning: [], completed: [] };
    gaps.forEach((gap) => {
      const status = progress[gap.name]?.status || 'not_started';
      map[status].push({ ...gap, status });
    });
    return map;
  }, [gaps, progress]);

  if (!gaps.length) return (
    <div className="text-center py-20 animate-fade-in">
      <div className="text-6xl mb-4">🚀</div>
      <h3 className="text-white text-xl font-bold mb-2">No Skills to Track Yet</h3>
      <p className="text-slate-400 mb-6">Complete your assessment first to start tracking progress.</p>
      <Button variant="primary" onClick={() => navigate('/assessment')}>Take Assessment</Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div ref={topRef} />

      {/* Overall progress bar */}
      <div className="glass-strong rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-semibold">Overall Completion</span>
          <span className="text-indigo-400 font-bold">
            {grouped.completed.length}/{gaps.length} skills
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill"
               style={{ width: `${(grouped.completed.length / gaps.length) * 100}%` }} />
        </div>
        <div className="flex gap-4 mt-3 text-xs text-slate-400">
          {COLUMNS.map(({ id, label, icon }) => (
            <span key={id}>{icon} {grouped[id].length} {label}</span>
          ))}
        </div>
      </div>

      {/* Kanban columns */}
      <div className="grid lg:grid-cols-3 gap-6">
        {COLUMNS.map(({ id, label, icon, color }) => (
          <div key={id}>
            <div className="flex items-center gap-2 mb-3 px-1">
              <span className="text-lg">{icon}</span>
              <h3 className="text-white font-semibold text-sm">{label}</h3>
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ background: `${color}22`, color }}>
                {grouped[id].length}
              </span>
            </div>

            <div className="space-y-3 min-h-32">
              {grouped[id].map((gap) => (
                <SkillCard
                  key={gap.name}
                  gap={gap}
                  onStatusChange={handleStatusChange}
                  colColor={color}
                />
              ))}
              {grouped[id].length === 0 && (
                <div className="text-center py-8 rounded-xl text-slate-600 text-sm border-2 border-dashed border-white/5">
                  No skills here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ gap, onStatusChange, colColor }) {
  const nextStatus = STATUS_NEXT[gap.status];
  const nextLabel  = {
    not_started: 'Start Learning',
    learning:    'Mark Complete',
    completed:   'Reset',
  }[gap.status];

  return (
    <div className="glass rounded-xl p-4 transition-all duration-150 hover:border-white/15"
         style={{ border: `1px solid rgba(255,255,255,0.07)` }}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-white text-sm font-semibold leading-tight">{gap.name}</p>
        <SkillStatusBadge status={gap.status} />
      </div>
      <p className="text-slate-500 text-xs mb-3 line-clamp-2">{gap.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">Level {gap.currentLevel}/{gap.required}</span>
        <button
          onClick={() => onStatusChange(gap.name, nextStatus)}
          className="text-xs font-medium px-2.5 py-1 rounded-lg transition-all hover:opacity-90 active:scale-95"
          style={{ background: `${colColor}22`, color: colColor, border: `1px solid ${colColor}44` }}
        >
          {nextLabel} →
        </button>
      </div>
    </div>
  );
}
