// src/components/ui/Spinner.jsx
export default function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12', xl: 'w-16 h-16' };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} rounded-full border-2 border-transparent animate-spin-slow`}
        style={{ borderTopColor: '#6366f1', borderRightColor: '#8b5cf6' }}
      />
    </div>
  );
}

export function FullPageSpinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50"
         style={{ background: '#0f0f1a' }}>
      <div className="text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full border-2 border-transparent animate-spin-slow mx-auto mb-4"
             style={{ borderTopColor: '#6366f1', borderRightColor: '#8b5cf6' }} />
        <p className="text-slate-400 text-sm font-medium">Loading…</p>
      </div>
    </div>
  );
}
