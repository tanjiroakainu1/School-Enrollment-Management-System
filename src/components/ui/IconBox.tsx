import type { LucideIcon } from 'lucide-react';

type Variant = 'blue' | 'emerald' | 'orange' | 'purple' | 'slate' | 'rose';

const variants: Record<Variant, string> = {
  blue: 'bg-gradient-to-br from-red-500 to-rose-600 shadow-red-500/25',
  emerald: 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/25',
  orange: 'bg-gradient-to-br from-orange-500 to-amber-600 shadow-orange-500/25',
  purple: 'bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-500/25',
  slate: 'bg-gradient-to-br from-slate-500 to-slate-700 shadow-slate-500/20',
  rose: 'bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/25',
};

interface IconBoxProps {
  icon: LucideIcon;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function IconBox({ icon: Icon, variant = 'blue', size = 'md', className = '' }: IconBoxProps) {
  const sizeClass = { sm: 'p-2 rounded-xl', md: 'p-2.5 rounded-xl', lg: 'p-3 rounded-2xl' }[size];
  const iconSize = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' }[size];

  return (
    <div className={`${sizeClass} ${variants[variant]} shadow-lg shrink-0 ring-2 ring-white/20 dark:ring-slate-700/50 ${className}`}>
      <Icon className={`${iconSize} text-white`} />
    </div>
  );
}
