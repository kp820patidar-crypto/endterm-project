// src/components/assessment/SkillSlider.jsx
import { useCallback } from 'react';

const LEVEL_LABELS = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];
const LEVEL_COLORS = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#6366f1'];

export default function SkillSlider({ skill, value, onChange }) {
  // useCallback: prevent recreating handler on every parent re-render
  const handleChange = useCallback(
    (e) => onChange(skill.name, Number(e.target.value)),
    [skill.name, onChange]
  );

  const pct   = (value / skill.maxLevel) * 100;
  const color = LEVEL_COLORS[value] || '#475569';
  const label = LEVEL_LABELS[value] || 'Not assessed';

  return (
    <div className="glass rounded-xl p-5 transition-all duration-200 hover:border-white/15"
         style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
              {skill.category}
            </span>
          </div>
          <h4 className="text-white font-semibold text-sm">{skill.name}</h4>
          <p className="text-slate-500 text-xs mt-0.5 leading-relaxed line-clamp-2">{skill.description}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-xl font-bold" style={{ color }}>{value}</span>
          <p className="text-xs font-medium" style={{ color }}>{label}</p>
        </div>
      </div>

      {/* Required level indicator */}
      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
        <span>Required: <strong className="text-slate-300">{skill.maxLevel}/5</strong></span>
        <span className="text-slate-600">•</span>
        <span>Your level: <strong style={{ color }}>{value}/5</strong></span>
      </div>

      {/* Slider */}
      <input
        id={`slider-${skill.name.replace(/\s+/g, '-')}`}
        type="range"
        min={0}
        max={skill.maxLevel}
        step={1}
        value={value}
        onChange={handleChange}
        className="w-full"
        style={{ accentColor: color }}
        aria-label={`${skill.name} skill level`}
      />

      {/* Level ticks */}
      <div className="flex justify-between mt-1">
        {Array.from({ length: skill.maxLevel + 1 }, (_, i) => (
          <span key={i} className={`text-xs ${i === value ? 'font-bold' : 'text-slate-600'}`}
                style={{ color: i === value ? color : undefined }}>{i}</span>
        ))}
      </div>

      {/* Gap warning */}
      {value < skill.maxLevel && value > 0 && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-400">
          <span>⚠️</span>
          <span>Gap of {skill.maxLevel - value} level{skill.maxLevel - value > 1 ? 's' : ''} to close</span>
        </div>
      )}
      {value === 0 && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-rose-400">
          <span>🔴</span>
          <span>Not started – high priority in your plan</span>
        </div>
      )}
      {value === skill.maxLevel && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400">
          <span>✅</span>
          <span>At required level!</span>
        </div>
      )}
    </div>
  );
}
