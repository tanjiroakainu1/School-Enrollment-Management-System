interface PublicSectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

export default function PublicSectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: PublicSectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div
      className={`${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'} mb-12 sm:mb-16 ${className}`}
    >
      <div className={`inline-flex items-center gap-2 mb-4 ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-red-500/60" />
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-emerald-500/60" />
      </div>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-slate-50 tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
}
