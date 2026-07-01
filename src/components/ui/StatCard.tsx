import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { StatCard as StatCardType } from '../../types';

const ACCENTS = [
  { bg: 'from-red-500/10 to-rose-500/5 border-red-100/80 dark:from-red-500/20 dark:to-rose-500/10 dark:border-red-800/50', dot: 'bg-red-500' },
  { bg: 'from-rose-500/10 to-red-500/5 border-rose-100/80 dark:from-rose-500/20 dark:to-red-500/10 dark:border-rose-800/50', dot: 'bg-rose-500' },
  { bg: 'from-emerald-500/10 to-teal-500/5 border-emerald-100/80 dark:from-emerald-500/20 dark:to-teal-500/10 dark:border-emerald-800/50', dot: 'bg-emerald-500' },
  { bg: 'from-orange-500/10 to-amber-500/5 border-orange-100/80 dark:from-orange-500/20 dark:to-amber-500/10 dark:border-orange-800/50', dot: 'bg-orange-500' },
];

export default function StatCard({ label, value, change, trend = 'neutral', index = 0 }: StatCardType & { index?: number }) {
  const trendIcon = {
    up: <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />,
    down: <TrendingDown className="w-3.5 h-3.5 text-rose-500" />,
    neutral: <Minus className="w-3.5 h-3.5 text-slate-400" />,
  };

  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <div
      className={`premium-card p-4 sm:p-5 bg-gradient-to-br ${accent.bg} card-hover group relative overflow-hidden animate-fade-in-up`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${accent.dot} opacity-60 group-hover:opacity-100 transition-opacity`} />
      </div>
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-gradient-to-br from-white/50 dark:from-white/10 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-700" />
      <p className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-widest truncate relative pr-6">{label}</p>
      <p className="text-2xl sm:text-3xl lg:text-4xl font-black mt-2 tracking-tight relative">
        <span className="bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">{value}</span>
      </p>
      {change && (
        <div className="flex items-center gap-2 mt-3 relative">
          <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-white/70 dark:bg-slate-700/70 shadow-sm ring-1 ring-slate-200/50 dark:ring-slate-600/50">
            {trendIcon[trend]}
          </span>
          <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-300 font-semibold truncate">{change}</span>
        </div>
      )}
    </div>
  );
}
