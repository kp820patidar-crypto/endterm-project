// src/components/ui/Button.jsx
export default function Button({
  children,
  variant = 'primary',
  size    = 'md',
  loading = false,
  disabled = false,
  onClick,
  type    = 'button',
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:   'bg-gradient-to-r from-indigo-500 to-violet-600 text-white hover:from-indigo-400 hover:to-violet-500 focus:ring-indigo-500 shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20 focus:ring-slate-500',
    ghost:     'text-slate-400 hover:text-white hover:bg-white/5 focus:ring-slate-500',
    danger:    'bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:from-rose-400 hover:to-pink-500 focus:ring-rose-500 shadow-lg hover:shadow-rose-500/25 hover:-translate-y-0.5 active:translate-y-0',
    success:   'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-400 hover:to-teal-500 focus:ring-emerald-500 shadow-lg',
  };

  const sizes = {
    sm:  'px-3 py-1.5 text-sm',
    md:  'px-5 py-2.5 text-sm',
    lg:  'px-7 py-3 text-base',
    xl:  'px-9 py-4 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin-slow" />
      )}
      {children}
    </button>
  );
}
