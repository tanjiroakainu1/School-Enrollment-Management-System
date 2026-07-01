import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  size?: 'sm' | 'md';
  className?: string;
}

export default function ThemeToggle({ size = 'md', className = '' }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  const sizeClass = size === 'sm' ? 'p-2' : 'p-2.5';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`relative ${sizeClass} rounded-xl transition-all duration-300 active:scale-95 ring-1 shadow-sm ${
        isDark
          ? 'bg-slate-800 text-amber-400 hover:bg-slate-700 ring-slate-600 hover:ring-amber-500/40'
          : 'bg-white text-slate-600 hover:bg-red-50 hover:text-red-600 ring-slate-200/80 hover:ring-red-200'
      } ${className}`}
    >
      <span className="relative block w-[18px] h-[18px]">
        <Sun
          className={`${iconSize} absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
          }`}
        />
        <Moon
          className={`${iconSize} absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
          }`}
        />
      </span>
    </button>
  );
}
