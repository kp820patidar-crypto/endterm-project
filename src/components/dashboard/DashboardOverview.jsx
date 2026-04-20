// src/components/dashboard/DashboardOverview.jsx
import { useMemo }        from 'react';
import { useNavigate }    from 'react-router-dom';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { useAuth }        from '../../contexts/AuthContext';
import { getGapSummary }  from '../../utils/gapCalculator';
import Card, { CardHeader } from '../ui/Card';
import Button               from '../ui/Button';
import ProgressRing         from './ProgressRing';

export default function DashboardOverview() {
  const { user }                                         = useAuth();
  const { activeRole, gaps, learningPlan, progress }     = useUserProfile();
  const navigate                                         = useNavigate();

  // useMemo: only recompute when gaps change
  const summary = useMemo(() => (gaps.length ? getGapSummary(gaps) : null), [gaps]);

  // useMemo: compute progress stats
  const progressStats = useMemo(() => {
    const vals     = Object.values(progress);
    const learning  = vals.filter((p) => p.status === 'learning').length;
    const completed = vals.filter((p) => p.status === 'completed').length;
    return { learning, completed, total: vals.length };
  }, [progress]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="glass-strong rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
             style={{ background: 'radial-gradient(ellipse at top right, #6366f1, transparent 60%)' }} />
        <div className="relative">
          <p className="text-indigo-400 text-sm font-medium mb-1">{greeting},</p>
          <h2 className="text-white text-3xl font-bold mb-2">{user?.displayName || 'there'} 👋</h2>
          <p className="text-slate-400 text-sm max-w-md">
            {activeRole
              ? `You're on track to become a ${activeRole.title}. Keep going!`
              : "Pick a target role to get your personalized skill gap analysis."}
          </p>
          {!activeRole && (
            <Button variant="primary" size="md" onClick={() => navigate('/roles')} className="mt-4">
              Choose a Role →
            </Button>
          )}
        </div>
      </div>

      {/* Stats grid */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
          <StatCard icon="🎯" label="Target Role"   value={activeRole?.title || '—'} sub="Selected role"    color="indigo" />
          <StatCard icon="📊" label="Overall Match" value={`${summary.avgPct}%`}     sub="Skills readiness" color="violet" />
          <StatCard icon="🚨" label="Critical Gaps" value={summary.critical}          sub="Needs attention"   color="rose" />
          <StatCard icon="✅" label="Skills Ready"  value={summary.complete}          sub={`of ${summary.total} required`} color="emerald" />
        </div>
      )}

      {/* Main content row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Progress ring */}
        {summary && (
          <Card className="flex flex-col items-center justify-center gap-4">
            <CardHeader title="Skill Readiness" subtitle="Your current match to role requirements" />
            <ProgressRing pct={summary.avgPct} size={160} stroke={14}
              label={`${summary.complete} / ${summary.total} skills`}
              sublabel="at required level" />
          </Card>
        )}

        {/* Quick actions */}
        <Card className="lg:col-span-2">
          <CardHeader title="Quick Actions" icon="⚡" />
          <div className="grid sm:grid-cols-2 gap-3 mt-2">
            {[
              { label: 'Reassess Skills',  icon: '📝', to: '/assessment',    disabled: !activeRole },
              { label: 'View Gap Chart',   icon: '📊', to: '/analysis',      disabled: !gaps.length },
              { label: 'Learning Plan',    icon: '📚', to: '/learning-plan', disabled: !learningPlan.length },
              { label: 'Track Progress',   icon: '🚀', to: '/progress',      disabled: !gaps.length },
            ].map(({ label, icon, to, disabled }) => (
              <button key={to}
                onClick={() => !disabled && navigate(to)}
                disabled={disabled}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-150
                  ${disabled
                    ? 'border-white/5 text-slate-600 cursor-not-allowed'
                    : 'border-white/10 hover:border-indigo-500/40 hover:bg-indigo-500/5 text-slate-300 hover:text-white cursor-pointer'
                  }`}
              >
                <span className="text-xl">{icon}</span>
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning progress */}
      {progressStats.total > 0 && (
        <Card>
          <CardHeader title="Learning Progress" icon="📈" subtitle={`${progressStats.completed} skills completed, ${progressStats.learning} in progress`} />
          <div className="mt-4 space-y-3">
            {[
              { label: 'Completed',   count: progressStats.completed,  total: progressStats.total, color: '#10b981' },
              { label: 'Learning',    count: progressStats.learning,   total: progressStats.total, color: '#6366f1' },
              { label: 'Not Started', count: progressStats.total - progressStats.completed - progressStats.learning, total: progressStats.total, color: '#475569' },
            ].map(({ label, count, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>{label}</span><span>{count}/{total}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${(count/total)*100}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, sub, color }) {
  const colors = {
    indigo:  { bg: 'rgba(99,102,241,0.1)',  border: 'rgba(99,102,241,0.2)',  text: '#818cf8' },
    violet:  { bg: 'rgba(139,92,246,0.1)',  border: 'rgba(139,92,246,0.2)',  text: '#a78bfa' },
    rose:    { bg: 'rgba(244,63,94,0.1)',   border: 'rgba(244,63,94,0.2)',   text: '#fb7185' },
    emerald: { bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.2)',  text: '#34d399' },
  };
  const c = colors[color] || colors.indigo;
  return (
    <div className="rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5"
         style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-xl font-bold truncate" style={{ color: c.text }}>{value}</div>
      <div className="text-xs text-slate-500 mt-0.5">{label}</div>
      <div className="text-xs text-slate-600">{sub}</div>
    </div>
  );
}
