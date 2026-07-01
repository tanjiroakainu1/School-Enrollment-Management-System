import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function SectionHeader({ eyebrow, title, description, action, className = '' }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 sm:mb-6 ${className}`}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="section-eyebrow mb-2">{eyebrow}</p>
        )}
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">{title}</h3>
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
