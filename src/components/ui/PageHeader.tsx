import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  badge?: string;
}

export default function PageHeader({ title, description, action, badge }: PageHeaderProps) {
  return (
    <div className="relative mb-6 sm:mb-8 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {badge && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 ring-1 ring-red-100 dark:ring-red-800/60 mb-3">
              {badge}
            </span>
          )}
          <div className="flex items-center gap-3 mb-2">
            <div className="h-9 w-1.5 rounded-full bg-gradient-to-b from-red-500 via-rose-500 to-emerald-400 shadow-lg shadow-red-500/30" />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-slate-50 tracking-tight leading-tight">{title}</h2>
          </div>
          {description && (
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed max-w-2xl pl-5">{description}</p>
          )}
        </div>
        {action && <div className="flex-shrink-0 w-full sm:w-auto pl-5 sm:pl-0">{action}</div>}
      </div>
      <div className="mt-5 h-px bg-gradient-to-r from-red-500/20 via-emerald-500/20 to-transparent" />
    </div>
  );
}
