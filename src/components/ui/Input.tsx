import type { InputHTMLAttributes } from 'react';
export { FormCard } from './Card';

export const inputClass =
  'w-full px-4 py-3 text-sm border border-slate-200/80 dark:border-slate-600 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-red-500/25 focus:border-red-400 outline-none transition-all duration-200 shadow-sm hover:border-slate-300 dark:hover:border-slate-500';

export const selectClass =
  'w-full px-4 py-3 text-sm border border-slate-200/80 dark:border-slate-600 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-slate-50 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-red-500/25 focus:border-red-400 outline-none transition-all duration-200 shadow-sm';

export const textareaClass =
  'w-full px-4 py-3 text-sm border border-slate-200/80 dark:border-slate-600 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-red-500/25 focus:border-red-400 outline-none transition-all duration-200 resize-y shadow-sm';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-300 uppercase tracking-widest mb-2">{label}</label>
      )}
      <input className={`${inputClass} ${className}`} {...props} />
    </div>
  );
}
