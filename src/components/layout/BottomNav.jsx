// src/components/layout/BottomNav.jsx
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/dashboard',     label: 'Home',     icon: '🏠' },
  { to: '/roles',         label: 'Roles',    icon: '🎯' },
  { to: '/analysis',      label: 'Analysis', icon: '📊' },
  { to: '/progress',      label: 'Progress', icon: '🚀' },
  { to: '/social',        label: 'Community',icon: '👥' },
];

export default function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 py-2 safe-area-bottom"
         style={{ background: '#1a1a2e', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {items.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 ${
              isActive ? 'text-indigo-400' : 'text-slate-500'
            }`
          }
        >
          <span className="text-lg">{icon}</span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
