// src/components/social/GroupCard.jsx
import Button from '../ui/Button';

export default function GroupCard({ group, isMember, onJoin, joining }) {
  return (
    <div className="glass rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15"
         style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-white font-bold text-base">{group.name}</h3>
          <p className="text-slate-400 text-sm mt-1 leading-relaxed">{group.description}</p>
        </div>
        {isMember && (
          <span className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full font-semibold text-emerald-300"
                style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.25)' }}>
            ✓ Joined
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Member avatars stack */}
          <div className="flex -space-x-2">
            {(group.memberNames || []).slice(0, 4).map((name, i) => (
              <div key={i}
                   className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white border-2"
                   style={{ borderColor: '#1a1a2e', zIndex: 4 - i }}
                   title={name}>
                {name?.[0]?.toUpperCase() || '?'}
              </div>
            ))}
          </div>
          <span className="text-slate-400 text-xs">
            {group.members?.length || 0} member{(group.members?.length || 0) !== 1 ? 's' : ''}
          </span>
        </div>
        {!isMember && (
          <Button variant="secondary" size="sm" loading={joining} onClick={() => onJoin(group.groupId)}>
            Join Group
          </Button>
        )}
      </div>
    </div>
  );
}
