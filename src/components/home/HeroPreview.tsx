import { Activity, CheckCircle2, Clock, Users } from 'lucide-react';

const MINI_STATS = [
  { label: 'Enrolled', value: '1,842', icon: Users, tone: 'text-red-400' },
  { label: 'Pending', value: '67', icon: Clock, tone: 'text-amber-400' },
  { label: 'Approved', value: '94%', icon: CheckCircle2, tone: 'text-emerald-400' },
];

const PIPELINE = [
  { step: 'Applied', pct: 100, color: 'bg-red-500' },
  { step: 'Reviewed', pct: 80, color: 'bg-rose-500' },
  { step: 'Approved', pct: 68, color: 'bg-orange-500' },
  { step: 'Enrolled', pct: 56, color: 'bg-emerald-500' },
];

export default function HeroPreview() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto animate-fade-in-up delay-200">
      <div className="absolute -inset-4 bg-gradient-to-br from-red-500/20 via-rose-500/10 to-emerald-500/20 rounded-[2rem] blur-2xl" />

      <div className="relative home-hero-preview rounded-[1.75rem] ring-1 ring-white/15 shadow-2xl shadow-black/30 overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          <span className="ml-2 text-[10px] font-semibold text-white/50 tracking-wide">
            SEM Dashboard · Live Preview
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {MINI_STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-white/8 backdrop-blur-sm ring-1 ring-white/10 p-3 text-center"
              >
                <s.icon className={`w-4 h-4 mx-auto mb-1.5 ${s.tone}`} />
                <p className="text-lg sm:text-xl font-black text-white leading-none">{s.value}</p>
                <p className="text-[9px] uppercase tracking-wider text-white/50 mt-1 font-bold">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white/6 ring-1 ring-white/10 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-white/90">Admission Pipeline</p>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                <Activity className="w-3 h-3" />
                Live
              </span>
            </div>
            <div className="space-y-2.5">
              {PIPELINE.map((p) => (
                <div key={p.step}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/70 font-medium">{p.step}</span>
                    <span className="text-white/50 font-mono">{p.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${p.color} transition-all duration-700`}
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-red-600/30 to-emerald-600/30 ring-1 ring-white/15 p-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">Application APP-284719</p>
              <p className="text-[10px] text-emerald-200/80">Approved · Awaiting payment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -left-4 sm:-left-8 top-1/4 home-float-badge glass-dark rounded-2xl px-3 py-2 ring-1 ring-white/20 shadow-xl hidden sm:flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[11px] font-bold text-white/90">99.9% Uptime</span>
      </div>
      <div className="absolute -right-2 sm:-right-6 bottom-8 home-float-badge-delay glass-dark rounded-2xl px-3 py-2 ring-1 ring-white/20 shadow-xl hidden sm:flex items-center gap-2">
        <span className="text-[11px] font-bold text-white/90">SY 2026–2027</span>
      </div>
    </div>
  );
}
