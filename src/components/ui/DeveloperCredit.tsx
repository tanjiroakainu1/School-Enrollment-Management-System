import { Code2, Sparkles, Heart, Terminal } from 'lucide-react';
import { DEVELOPER } from '../../data/developer';

type Variant = 'hero' | 'footer' | 'dashboard' | 'sidebar' | 'auth' | 'inline';

interface DeveloperCreditProps {
  variant?: Variant;
  className?: string;
}

export default function DeveloperCredit({ variant = 'dashboard', className = '' }: DeveloperCreditProps) {
  if (variant === 'hero') {
    return (
      <div className={`relative overflow-hidden rounded-3xl ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-950 to-emerald-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(220,38,38,0.3)_0,_transparent_50%)]" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-500/20 rounded-full blur-3xl" />

        <div className="relative px-6 sm:px-10 py-10 sm:py-14 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-center sm:text-left">
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-500 via-rose-500 to-emerald-400 animate-pulse-glow blur-sm scale-110" />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-emerald-500 flex items-center justify-center text-2xl sm:text-3xl font-black text-white shadow-2xl ring-4 ring-white/20 dev-avatar-float">
              {DEVELOPER.initials}
            </div>
            <div className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-slate-900 ring-2 ring-emerald-400">
              <Code2 className="w-3.5 h-3.5 text-emerald-300" />
            </div>
          </div>

          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 ring-1 ring-white/20 text-[10px] font-bold uppercase tracking-widest text-red-200 mb-3">
              <Sparkles className="w-3 h-3 text-amber-400" />
              System Developer
            </div>
            <p className="text-white/80 text-sm font-medium mb-1">Designed & Built by</p>
            <h3 className="text-3xl sm:text-4xl font-black dev-name-shimmer tracking-tight">{DEVELOPER.name}</h3>
            <p className="text-red-200 font-semibold mt-1 flex items-center justify-center sm:justify-start gap-2 text-sm">
              <Terminal className="w-4 h-4" />
              {DEVELOPER.title}
            </p>
            <p className="text-slate-300 text-sm mt-3 max-w-md leading-relaxed">
              {DEVELOPER.tagline} — architecting seamless enrollment experiences from concept to code.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500 font-mono bg-black/30 px-3 py-1.5 rounded-lg ring-1 ring-white/10">
              <span className="text-red-400">&lt;</span>
              <span className="text-emerald-300">{DEVELOPER.name.split(' ')[0]}</span>
              <span className="text-white/40">/</span>
              <span className="text-emerald-400">build</span>
              <span className="text-red-400">/&gt;</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/15 via-rose-600/15 to-emerald-600/15" />
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 via-rose-500 to-emerald-400 flex items-center justify-center text-sm font-black text-white shadow-lg ring-2 ring-white/30">
              {DEVELOPER.initials}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Developed by</p>
              <p className="text-lg font-extrabold text-white">{DEVELOPER.name}</p>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <Code2 className="w-3 h-3 text-emerald-300" />
                {DEVELOPER.title}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
            Made with <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" /> for education
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`px-3 py-3 mb-2 ${className}`}>
        <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-3 text-center">
          <div className="w-9 h-9 mx-auto rounded-lg bg-gradient-to-br from-red-500 to-emerald-600 flex items-center justify-center text-xs font-black text-white shadow-md mb-2">
            {DEVELOPER.initials}
          </div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Developer</p>
          <p className="text-xs font-extrabold text-white mt-0.5 leading-tight">{DEVELOPER.name}</p>
        </div>
      </div>
    );
  }

  if (variant === 'auth') {
    return (
      <div className={`mt-8 lg:mt-10 ${className}`}>
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur ring-1 ring-white/15">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 via-red-500 to-rose-600 flex items-center justify-center text-sm font-black text-white shadow-lg shrink-0 dev-avatar-float">
            {DEVELOPER.initials}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-300/70">Developed by</p>
            <p className="text-base font-extrabold text-white truncate">{DEVELOPER.name}</p>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {DEVELOPER.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-300 ${className}`}>
        <span className="w-5 h-5 rounded-md bg-gradient-to-br from-red-500 to-emerald-600 flex items-center justify-center text-[8px] font-black text-white">
          {DEVELOPER.initials}
        </span>
        <span>by <strong className="text-slate-700 dark:text-slate-200 font-bold">{DEVELOPER.name}</strong></span>
      </span>
    );
  }

  /* dashboard default */
  return (
    <div className={`relative overflow-hidden rounded-2xl premium-card ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-rose-500/5 to-emerald-500/5" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl" />
      <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative shrink-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-emerald-500 flex items-center justify-center text-sm font-black text-white shadow-lg ring-2 ring-white dev-avatar-float">
              {DEVELOPER.initials}
            </div>
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 ring-2 ring-white flex items-center justify-center">
              <Sparkles className="w-2 h-2 text-white" />
            </span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-300 flex items-center gap-1">
              <Code2 className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
              System Developer
            </p>
            <p className="text-base sm:text-lg font-extrabold dev-name-shimmer-dark">{DEVELOPER.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">{DEVELOPER.title} · {DEVELOPER.tagline}</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-300 font-mono bg-slate-100/80 dark:bg-slate-700/80 px-3 py-2 rounded-xl ring-1 ring-slate-200/80 dark:ring-slate-600/80">
          <span className="text-emerald-500 dark:text-emerald-400">&lt;</span>
          <span className="text-red-600 dark:text-red-400 font-bold">RJ</span>
          <span className="text-slate-400">/</span>
          <span className="text-emerald-600 dark:text-emerald-400">dev</span>
          <span className="text-emerald-500 dark:text-emerald-400">&gt;</span>
        </div>
      </div>
    </div>
  );
}
