// src/components/ui/Card.jsx
export default function Card({ children, className = '', hover = false, glow = false, onClick }) {
  const base = 'glass rounded-2xl p-6 transition-all duration-200';
  const hoverCls  = hover  ? 'hover:border-indigo-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer' : '';
  const glowCls   = glow   ? 'glow-primary' : '';
  return (
    <div className={`${base} ${hoverCls} ${glowCls} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon }) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        {icon && <span className="text-2xl">{icon}</span>}
        <div>
          <h3 className="text-white font-semibold text-lg leading-tight">{title}</h3>
          {subtitle && <p className="text-slate-400 text-sm mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
