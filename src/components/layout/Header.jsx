// src/components/layout/Header.jsx
import { useAuth }        from '../../contexts/AuthContext';
import { useUserProfile } from '../../contexts/UserProfileContext';
import Button             from '../ui/Button';

export default function Header({ title, subtitle }) {
  const { user, logout }   = useAuth();
  const { activeRole }     = useUserProfile();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 lg:px-8"
            style={{ background: 'rgba(15,15,26,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      {/* Left: page title */}
      <div>
        <h2 className="text-white font-bold text-xl leading-none">{title}</h2>
        {subtitle && <p className="text-slate-400 text-sm mt-0.5">{subtitle}</p>}
      </div>

      {/* Right: user controls */}
      <div className="flex items-center gap-3">
        {activeRole && (
          <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-indigo-300"
                style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}>
            {activeRole.icon} {activeRole.title}
          </span>
        )}
        {/* Avatar + name (desktop) */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white">
            {user?.displayName?.[0]?.toUpperCase() || '?'}
          </div>
          <span className="text-sm text-slate-300 font-medium">{user?.displayName || 'User'}</span>
        </div>
        {/* Logout (mobile only – desktop has sidebar) */}
        <Button variant="ghost" size="sm" onClick={logout} className="lg:hidden text-rose-400 hover:text-rose-300">
          Sign out
        </Button>
      </div>
    </header>
  );
}
