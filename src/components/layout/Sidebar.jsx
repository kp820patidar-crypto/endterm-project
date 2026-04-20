// src/components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useUserProfile } from '../../contexts/UserProfileContext';
import Button from '../ui/Button';

const navItems = [
  { to: '/dashboard',      label: 'Dashboard',     icon: '🏠' },
  { to: '/roles',          label: 'Choose Role',   icon: '🎯' },
  { to: '/assessment',     label: 'Assessment',    icon: '📝' },
  { to: '/analysis',       label: 'Gap Analysis',  icon: '📊' },
  { to: '/learning-plan',  label: 'Learning Plan', icon: '📚' },
  { to: '/progress',       label: 'My Progress',   icon: '🚀' },
  { to: '/social',         label: 'Community',     icon: '👥' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { activeRole }   = useUserProfile();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen fixed left-0 top-0 z-40"
           style={{ background: '#1a1a2e', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

      {/* Logo */}
      <div className="p-6 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center text-lg shadow-lg">
            🎯
          </div>
          <div>
            <h1 className="text-white font-bold text-base leading-none">CareerMentor</h1>
            <p className="text-indigo-400 text-xs mt-0.5">Skill Gap Analyzer</p>
          </div>
        </div>
      </div>

      {/* Active role badge */}
      {activeRole && (
        <div className="mx-4 mb-4 px-3 py-2 rounded-xl"
             style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <p className="text-indigo-300 text-xs font-medium">Target Role</p>
          <p className="text-white text-sm font-semibold truncate">{activeRole.icon} {activeRole.title}</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <span className="text-base">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
            {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.displayName || 'User'}</p>
            <p className="text-slate-500 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={logout} className="w-full justify-start text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">
          Sign out
        </Button>
      </div>
    </aside>
  );
}
