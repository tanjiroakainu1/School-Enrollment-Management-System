import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  iconColor?: string;
  children: ReactNode;
  className?: string;
  badge?: string;
}

export default function ChartCard({
  title,
  subtitle,
  icon: Icon,
  iconColor = 'bg-gradient-to-br from-red-500 to-rose-600',
  children,
  className = '',
  badge,
}: ChartCardProps) {
  return (
    <div className={`premium-card p-4 sm:p-6 animate-fade-in-up overflow-hidden ring-1 ring-slate-100/80 dark:ring-slate-700/50 ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500/0 via-red-500/40 to-emerald-500/0" />
      <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <div className={`p-2.5 rounded-xl ${iconColor} shadow-lg shrink-0`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100 truncate">{title}</h3>
            {subtitle && <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-300 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {badge && (
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 ring-1 ring-red-100 dark:ring-red-800/60">
            {badge}
          </span>
        )}
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}

export function ChartGrid({ children, cols = 2 }: { children: ReactNode; cols?: 1 | 2 | 3 }) {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 lg:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
  };
  return <div className={`grid ${gridClass[cols]} gap-4 sm:gap-5 mb-6 sm:mb-8`}>{children}</div>;
}
