import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const variants = {
  primary:
    'bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-600/30 hover:shadow-xl hover:shadow-red-600/40 border border-red-400/30 ring-1 ring-white/10 font-bold',
  glow:
    'bg-gradient-to-r from-red-600 via-rose-600 to-emerald-500 text-white hover:opacity-95 shadow-lg shadow-rose-500/30 animate-pulse-glow border border-white/10',
  secondary:
    'bg-white/90 dark:bg-slate-800/90 text-gray-700 dark:text-slate-100 border border-gray-200/80 dark:border-slate-600/80 hover:bg-white dark:hover:bg-slate-700 hover:border-red-200 dark:hover:border-red-500/40 hover:text-red-700 dark:hover:text-red-200 shadow-sm backdrop-blur-sm',
  danger:
    'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-500/25',
  success:
    'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-500/25',
  ghost:
    'bg-transparent text-gray-600 dark:text-slate-300 hover:bg-gray-100/80 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs gap-1.5 rounded-xl',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-7 py-3.5 text-base gap-2.5 rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  fullWidth = false,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] hover:scale-[1.02] ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
