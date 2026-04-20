// src/components/learning/LearningPlanCard.jsx
const TYPE_STYLE = {
  article: { icon: '📄', label: 'Article', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
  course:  { icon: '🎓', label: 'Course',  color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
  project: { icon: '🛠️', label: 'Project', color: '#34d399', bg: 'rgba(52,211,153,0.1)' },
};

const PRIORITY_BADGE = {
  critical: { text: 'Critical', color: '#f43f5e', bg: 'rgba(244,63,94,0.12)' },
  high:     { text: 'High',     color: '#f97316', bg: 'rgba(249,115,22,0.12)' },
  medium:   { text: 'Medium',   color: '#eab308', bg: 'rgba(234,179,8,0.12)'  },
  low:      { text: 'Low',      color: '#22c55e', bg: 'rgba(34,197,94,0.12)'  },
};

export default function LearningPlanCard({ item }) {
  const badge = PRIORITY_BADGE[item.priority] || PRIORITY_BADGE.low;

  return (
    <div className="glass rounded-2xl p-6 transition-all duration-200 hover:border-white/15 animate-fade-in-up"
         style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-white font-bold text-base">{item.skillName}</h3>
          <p className="text-slate-400 text-sm mt-0.5">{item.description}</p>
        </div>
        <span className="flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{ background: badge.bg, color: badge.text === item.priority ? badge.color : badge.color }}>
          {badge.text} Priority
        </span>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-400">
        <span>⏱ {item.weeksEstimate}</span>
        <span>•</span>
        <span>📅 {item.hoursPerWeek}</span>
        <span>•</span>
        <span>Level {item.currentLevel} → {item.required}</span>
      </div>

      {/* Resources */}
      <div className="space-y-2 mb-4">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Learning Resources</h4>
        {item.resources.map((res, i) => {
          const ts = TYPE_STYLE[res.type] || TYPE_STYLE.article;
          return (
            <a key={i} href={res.url} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-white/5 group"
               style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: ts.bg }}>
                {ts.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-slate-200 text-sm font-medium truncate group-hover:text-white transition-colors">
                  {res.title}
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                    style={{ background: ts.bg, color: ts.color }}>
                {ts.label}
              </span>
              <span className="text-slate-600 group-hover:text-slate-400 transition-colors">↗</span>
            </a>
          );
        })}
      </div>

      {/* Milestones */}
      {item.milestones?.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Milestones</h4>
          <div className="flex flex-wrap gap-2">
            {item.milestones.map((m, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-full text-slate-300"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {m.label} · {m.targetWeek}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
