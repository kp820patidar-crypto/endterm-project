// src/components/progress/SkillStatusBadge.jsx
const STATUS = {
  not_started: { label: 'Not Started', color: '#475569', bg: 'rgba(71,85,105,0.15)',  icon: '⬜' },
  learning:    { label: 'Learning',    color: '#6366f1', bg: 'rgba(99,102,241,0.15)', icon: '📖' },
  completed:   { label: 'Completed',   color: '#10b981', bg: 'rgba(16,185,129,0.15)', icon: '✅' },
};

export default function SkillStatusBadge({ status = 'not_started' }) {
  const cfg = STATUS[status] || STATUS.not_started;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{ background: cfg.bg, color: cfg.color }}>
      {cfg.icon} {cfg.label}
    </span>
  );
}
