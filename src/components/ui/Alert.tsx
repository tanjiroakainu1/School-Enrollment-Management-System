import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import type { ReactNode } from 'react';

type AlertVariant = 'success' | 'error' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  children: ReactNode;
  className?: string;
}

const styles: Record<AlertVariant, { box: string; icon: typeof CheckCircle2 }> = {
  success: {
    box: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
    icon: CheckCircle2,
  },
  error: {
    box: 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800/60',
    icon: AlertCircle,
  },
  info: {
    box: 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800/60',
    icon: Info,
  },
};

export default function Alert({ variant = 'info', children, className = '' }: AlertProps) {
  const { box, icon: Icon } = styles[variant];
  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border text-sm font-medium animate-fade-in-up ${box} ${className}`}>
      <Icon className="w-5 h-5 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
