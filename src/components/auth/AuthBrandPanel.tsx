import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  GraduationCap,
  CheckCircle2,
  Shield,
  Zap,
} from 'lucide-react';
import { ROLE_ACCOUNTS } from '../../data/roleAccounts';
import DeveloperCredit from '../ui/DeveloperCredit';

const PERKS = [
  'Online application & document upload',
  'Real-time enrollment status tracking',
  'Secure role-based dashboards',
  'Nova AI assistant on every page',
];

interface AuthBrandPanelProps {
  mode: 'login' | 'register';
}

export default function AuthBrandPanel({ mode }: AuthBrandPanelProps) {
  return (
    <div className="auth-brand-panel relative flex flex-col justify-between px-6 sm:px-10 lg:px-12 xl:px-14 py-10 lg:py-12 text-white overflow-hidden min-h-[280px] lg:min-h-screen">
      <div className="absolute inset-0 home-hero-grid pointer-events-none opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,_rgba(220,38,38,0.35)_0,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,_rgba(16,185,129,0.2)_0,_transparent_50%)]" />
      <div className="absolute top-20 -right-20 w-64 h-64 bg-red-500/20 rounded-full blur-3xl hidden lg:block" />
      <div className="absolute bottom-32 -left-16 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl hidden lg:block" />

      <div className="relative z-10">
        <Link
          to="/home"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-red-500 via-rose-500 to-emerald-500 shadow-xl shadow-red-900/30 ring-2 ring-white/20">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300/90">SEM Platform</p>
            <p className="text-sm font-extrabold text-white/95">School Enrollment System</p>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] font-black leading-[1.1] tracking-tight max-w-md">
          {mode === 'login' ? (
            <>
              Welcome back.
              <span className="block gradient-text mt-1.5">Sign in to continue.</span>
            </>
          ) : (
            <>
              Start your journey.
              <span className="block gradient-text mt-1.5">Apply in minutes.</span>
            </>
          )}
        </h1>

        <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-md font-medium">
          {mode === 'login'
            ? 'Access your role dashboard — manage enrollments, applications, payments, and records from one secure portal.'
            : 'Create your student account to submit applications, upload documents, and track enrollment through every step.'}
        </p>

        <ul className="mt-6 space-y-2.5 hidden sm:block">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2.5 text-sm text-white/80">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              {perk}
            </li>
          ))}
        </ul>

        {mode === 'login' && (
          <div className="mt-8 hidden lg:block">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-3 flex items-center gap-2">
              <Shield className="w-3.5 h-3.5" />
              Demo credentials
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {ROLE_ACCOUNTS.map((a) => (
                <div
                  key={a.role}
                  className="rounded-xl bg-white/6 backdrop-blur-sm ring-1 ring-white/12 px-3 py-2.5 hover:bg-white/10 transition-colors"
                >
                  <p className="text-xs font-bold text-white/95">{a.label}</p>
                  <p className="text-[10px] text-white/50 font-mono mt-0.5 truncate">{a.email}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'register' && (
          <div className="mt-8 hidden lg:flex items-center gap-3 rounded-2xl bg-white/8 ring-1 ring-white/15 px-4 py-3 max-w-sm">
            <Zap className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-xs text-white/80 leading-relaxed">
              <span className="font-bold text-white">SY 2026–2027</span> — 1st semester enrollment is open. Register now to apply.
            </p>
          </div>
        )}
      </div>

      <div className="relative z-10 mt-10 lg:mt-0 hidden lg:block">
        <DeveloperCredit variant="auth" className="!mt-0" />
      </div>
    </div>
  );
}
