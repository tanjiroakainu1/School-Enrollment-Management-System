interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  pending: 'bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-950/60 dark:to-yellow-950/60 text-amber-800 dark:text-amber-300 ring-amber-200/60 dark:ring-amber-800/60',
  approved: 'bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-950/60 dark:to-green-950/60 text-emerald-800 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-800/60',
  rejected: 'bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-950/60 dark:to-rose-950/60 text-red-800 dark:text-red-300 ring-red-200/60 dark:ring-red-800/60',
  'under-review': 'bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-950/60 dark:to-rose-950/60 text-red-800 dark:text-red-300 ring-red-200/60 dark:ring-red-800/60',
  enrolled: 'bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-950/60 dark:to-teal-950/60 text-emerald-800 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-800/60',
  dropped: 'bg-gradient-to-r from-red-100 to-orange-100 dark:from-red-950/60 dark:to-orange-950/60 text-red-800 dark:text-red-300 ring-red-200/60 dark:ring-red-800/60',
  paid: 'bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-950/60 dark:to-green-950/60 text-emerald-800 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-800/60',
  partial: 'bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-950/60 dark:to-amber-950/60 text-orange-800 dark:text-orange-300 ring-orange-200/60 dark:ring-orange-800/60',
  active: 'bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-950/60 dark:to-green-950/60 text-emerald-800 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-800/60',
  inactive: 'bg-gradient-to-r from-slate-100 to-gray-100 dark:from-slate-800 dark:to-gray-800 text-slate-600 dark:text-slate-300 ring-slate-200/60 dark:ring-slate-600/60',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const style = statusStyles[status] || 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 ring-slate-200/60 dark:ring-slate-600/60';
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold capitalize ring-1 shadow-sm ${style}`}>
      {status.replace('-', ' ')}
    </span>
  );
}
