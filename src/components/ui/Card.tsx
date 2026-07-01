import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

interface QuickLinkCardProps {
  label: string;
  path: string;
  icon: LucideIcon;
  color: string;
  gradient?: string;
}

export default function QuickLinkCard({ label, path, icon: Icon, color, gradient }: QuickLinkCardProps) {
  return (
    <Link
      to={path}
      className="premium-card card-hover p-4 sm:p-5 flex items-center gap-4 group relative overflow-hidden"
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradient || 'from-red-500/5 to-emerald-500/5'}`} />
      <div className={`relative p-3 sm:p-3.5 rounded-2xl ${color} shadow-lg shadow-black/10 group-hover:scale-110 group-hover:-rotate-2 transition-all duration-300 ring-2 ring-white/30 dark:ring-slate-700/50`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
      <span className="relative flex-1 font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">{label}</span>
      <ArrowUpRight className="relative w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-red-500 dark:group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
    </Link>
  );
}

export function FormCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`premium-card p-5 sm:p-7 animate-fade-in-up glow-blue ${className}`}>
      {children}
    </div>
  );
}
