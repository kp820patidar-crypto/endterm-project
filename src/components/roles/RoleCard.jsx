// src/components/roles/RoleCard.jsx
import Button from '../ui/Button';

export default function RoleCard({ role, isSelected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(role)}
      className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1
        ${isSelected
          ? 'border-2 border-indigo-500 shadow-xl shadow-indigo-500/20'
          : 'border border-white/8 hover:border-white/20 hover:shadow-lg'
        }`}
      style={{ background: isSelected ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)' }}
    >
      {/* Selected badge */}
      {isSelected && (
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-semibold text-indigo-300"
              style={{ background: 'rgba(99,102,241,0.25)', border: '1px solid rgba(99,102,241,0.4)' }}>
          Selected ✓
        </span>
      )}

      {/* Gradient strip */}
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
        {role.icon}
      </div>

      <h3 className="text-white font-bold text-lg mb-1">{role.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{role.description}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">
          {role.requiredSkills?.length || 0} skills required
        </span>
        <Button variant={isSelected ? 'primary' : 'secondary'} size="sm"
                onClick={(e) => { e.stopPropagation(); onSelect(role); }}>
          {isSelected ? 'Selected' : 'Choose'}
        </Button>
      </div>
    </div>
  );
}
