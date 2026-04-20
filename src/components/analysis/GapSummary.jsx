// src/components/analysis/GapSummary.jsx
import { useMemo }        from 'react';
import { useNavigate }    from 'react-router-dom';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { getGapSummary }  from '../../utils/gapCalculator';
import Card               from '../ui/Card';
import Button             from '../ui/Button';

const PRIORITY_CONFIG = {
  critical: { label: 'Critical', color: '#f43f5e', bg: 'rgba(244,63,94,0.1)',  border: 'rgba(244,63,94,0.2)',  icon: '🚨' },
  high:     { label: 'High',     color: '#f97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', icon: '🔴' },
  medium:   { label: 'Medium',   color: '#eab308', bg: 'rgba(234,179,8,0.1)',  border: 'rgba(234,179,8,0.2)',  icon: '🟡' },
  low:      { label: 'Low',      color: '#22c55e', bg: 'rgba(34,197,94,0.1)',  border: 'rgba(34,197,94,0.2)',  icon: '🟢' },
  none:     { label: 'Ready',    color: '#6366f1', bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.2)', icon: '✅' },
};

export default function GapSummary() {
  const { gaps, activeRole } = useUserProfile();
  const navigate             = useNavigate();

  const summary = useMemo(() => (gaps.length ? getGapSummary(gaps) : null), [gaps]);

  if (!gaps.length) return (
    <div className="text-center py-16 animate-fade-in">
      <p className="text-slate-400 text-lg mb-4">No assessment data yet.</p>
      <Button variant="primary" onClick={() => navigate('/assessment')}>Take Assessment</Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Summary row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Skills',   value: summary.total,             icon: '🧩', color: '#818cf8' },
          { label: 'Ready',          value: summary.complete,           icon: '✅', color: '#34d399' },
          { label: 'Critical Gaps',  value: summary.critical,           icon: '🚨', color: '#fb7185' },
          { label: 'Avg Readiness',  value: `${summary.avgPct}%`,       icon: '📈', color: '#a78bfa' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="glass rounded-xl p-4 text-center">
            <div className="text-2xl mb-1">{icon}</div>
            <div className="text-2xl font-bold" style={{ color }}>{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Skill-by-skill table */}
      <Card>
        <h3 className="text-white font-bold text-lg mb-4">Skill-by-Skill Breakdown</h3>
        <div className="space-y-3">
          {gaps.map((gap) => {
            const cfg = PRIORITY_CONFIG[gap.priority];
            return (
              <div key={gap.name}
                   className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl transition-all hover:bg-white/3"
                   style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{cfg.icon}</span>
                    <span className="text-white text-sm font-semibold">{gap.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium ml-auto sm:ml-0"
                          style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                      {cfg.label}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs line-clamp-1">{gap.description}</p>
                </div>

                {/* Level bar */}
                <div className="sm:w-48 flex-shrink-0">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>You: {gap.currentLevel}</span>
                    <span>Need: {gap.required}</span>
                  </div>
                  <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                    {/* Required bar */}
                    <div className="absolute inset-0 rounded-full" style={{ background: 'rgba(99,102,241,0.2)' }} />
                    {/* Current level */}
                    <div className="h-full rounded-full transition-all duration-700"
                         style={{ width: `${(gap.currentLevel / gap.required) * 100}%`, background: cfg.color }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-3 justify-end pt-2">
        <Button variant="secondary" onClick={() => navigate('/assessment')}>Retake Assessment</Button>
        <Button variant="primary"   onClick={() => navigate('/learning-plan')}>View Learning Plan →</Button>
      </div>
    </div>
  );
}
