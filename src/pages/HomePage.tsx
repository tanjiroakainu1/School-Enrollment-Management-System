import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ArrowRight,
  LogIn,
  UserPlus,
  Sparkles,
  ChevronRight,
  Shield,
  ClipboardList,
  Wallet,
  Globe,
  FileUp,
  CreditCard,
  Activity,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Zap,
  Lock,
  Smartphone,
  Bot,
} from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import Button from '../components/ui/Button';
import PublicSectionHeader from '../components/home/PublicSectionHeader';
import HeroPreview from '../components/home/HeroPreview';
import { ENROLLMENT_FLOW, SYSTEM_FEATURES, ROLE_OVERVIEW } from '../data/systemFlow';
import { ROLE_ACCOUNTS } from '../data/roleAccounts';
import DeveloperCredit from '../components/ui/DeveloperCredit';

const ROLE_ICONS = {
  'Super Admin': Shield,
  Registrar: ClipboardList,
  Cashier: Wallet,
  Student: GraduationCap,
};

const FEATURE_ICONS = [Globe, FileUp, CreditCard, Lock, Activity, BarChart3];

const PROGRAMS = [
  { name: 'BS Computer Science', code: 'BSCS', slots: '86% full', color: 'from-red-500 to-rose-600' },
  { name: 'BS Information Technology', code: 'BSIT', slots: '92% full', color: 'from-rose-500 to-red-600' },
  { name: 'BS Accountancy', code: 'BSA', slots: '83% full', color: 'from-emerald-500 to-teal-600' },
  { name: 'BS Education', code: 'BSED', slots: '92% full', color: 'from-orange-500 to-amber-600' },
];

const TRUST_ITEMS = [
  { icon: Zap, label: 'Fast Online Apply' },
  { icon: Lock, label: 'Secure & Role-Based' },
  { icon: Smartphone, label: 'Mobile Friendly' },
  { icon: Bot, label: 'Nova AI Assistant' },
];

const FAQ = [
  {
    q: 'How do I apply as a new student?',
    a: 'Click "Apply as Student" to register, then complete your enrollment application and upload required documents. The Registrar will review within 3–5 business days.',
  },
  {
    q: 'What documents are required?',
    a: 'Birth Certificate (PSA), Form 137 / Transcript, Good Moral Certificate, and a recent 2×2 ID photo. Upload PDF, JPG, or PNG at the student portal.',
  },
  {
    q: 'How do staff members log in?',
    a: 'Use Staff Login with your role-specific demo credentials on the login page, or try Quick Access for one-click role switching during demos.',
  },
  {
    q: 'When is the enrollment period?',
    a: 'School Year 2026–2027, 1st Semester is currently open. Payment due date: July 15, 2026.',
  },
];

const HERO_STATS = [
  { value: '1,842+', label: 'Students Enrolled' },
  { value: '7', label: 'Step Workflow' },
  { value: '4', label: 'User Roles' },
  { value: '24/7', label: 'Portal Access' },
];

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden home-hero text-white">
        <div className="absolute inset-0 home-hero-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_40%,_rgba(220,38,38,0.28)_0,_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,_rgba(16,185,129,0.2)_0,_transparent_50%)]" />
        <div className="absolute top-16 right-[10%] w-80 h-80 bg-red-500/15 rounded-full blur-3xl animate-float hidden lg:block" />
        <div className="absolute bottom-10 left-[5%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float delay-300 hidden lg:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark ring-1 ring-white/20 text-xs font-bold text-red-100 mb-6">
                <Sparkles className="w-4 h-4 text-amber-400" />
                SY 2026–2027 · Enrollment Open
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.06] tracking-tight">
                Your enrollment journey,
                <span className="block gradient-text mt-2">from apply to enrolled.</span>
              </h1>

              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl font-medium">
                One platform for students, registrars, cashiers, and administrators — apply online,
                track your status, pay fees, and get officially enrolled without the paperwork chase.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/register" className="w-full sm:w-auto">
                  <Button size="lg" fullWidth className="!bg-white !text-slate-900 hover:!bg-red-50 !shadow-xl !shadow-black/20 !font-bold !border-0">
                    <UserPlus className="w-5 h-5" />
                    Apply as Student
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="secondary"
                    fullWidth
                    className="!bg-white/10 !text-white !border-white/30 hover:!bg-white/20 backdrop-blur-md !font-bold"
                  >
                    <LogIn className="w-5 h-5" />
                    Staff Login
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
                {TRUST_ITEMS.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/8 ring-1 ring-white/15 text-white/80"
                  >
                    <item.icon className="w-3.5 h-3.5 text-emerald-400" />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <HeroPreview />
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="glass-dark rounded-2xl p-4 sm:p-5 ring-1 ring-white/12 text-center card-hover animate-fade-in-up"
                style={{ animationDelay: `${200 + i * 80}ms` }}
              >
                <p className="text-2xl sm:text-3xl font-black bg-gradient-to-br from-white to-white/70 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-white/55 mt-1 font-semibold uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* Trust strip */}
      <section className="home-trust-strip border-y border-slate-200/80 dark:border-slate-800/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center sm:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 shrink-0">
              Trusted workflow
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {['Online Application', 'Document Verification', 'Fee Assessment', 'Official Enrollment'].map((t) => (
                <span key={t} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 sm:py-24 mesh-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PublicSectionHeader
            eyebrow="Degree Programs"
            title="Find your path"
            description="Four in-demand programs with real-time section capacity. Select yours when you apply."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROGRAMS.map((prog) => (
              <div
                key={prog.code}
                className="home-program-card premium-card card-hover p-5 sm:p-6 group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${prog.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-1">
                  {prog.code}
                </p>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                  {prog.name}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{prog.slots}</span>
                  <Link
                    to="/register"
                    className="text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 inline-flex items-center gap-0.5"
                  >
                    Apply
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Flow */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PublicSectionHeader
            eyebrow="How It Works"
            title="7 steps to official enrollment"
            description="Every role has a clear part in the journey — from first click to confirmed enrollment."
          />

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-300 via-red-300 to-emerald-400 dark:from-orange-700 dark:via-red-800 dark:to-emerald-700 hidden sm:block" />

            <div className="space-y-4 sm:space-y-5">
              {ENROLLMENT_FLOW.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className="relative flex gap-4 sm:gap-6 items-start animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <div className="relative z-10 shrink-0">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${step.color} flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-slate-900`}>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 premium-card card-hover p-4 sm:p-5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${step.lightBg} text-slate-600 dark:text-slate-300`}>
                          Step {step.id}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-400">{step.role}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">{step.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-300 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Role Overview */}
      <section className="py-16 sm:py-24 mesh-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PublicSectionHeader
            eyebrow="User Roles"
            title="Built for every stakeholder"
            description="Four dedicated dashboards — each with the tools they need, nothing they don't."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ROLE_OVERVIEW.map((role) => {
              const Icon = ROLE_ICONS[role.label as keyof typeof ROLE_ICONS];
              const account = ROLE_ACCOUNTS.find((a) => a.label === role.label);
              return (
                <div key={role.label} className="home-role-card premium-card card-hover p-5 sm:p-6 flex flex-col">
                  <div className={`w-12 h-12 rounded-2xl ${role.color} flex items-center justify-center shadow-lg mb-4 ring-2 ring-white dark:ring-slate-700`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{role.label}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300 mt-2 flex-1 leading-relaxed">{role.description}</p>
                  {account && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                      <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-400 uppercase tracking-wide mb-1.5">
                        Demo login
                      </p>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-300 truncate">{account.email}</p>
                      <p className="text-xs font-mono text-slate-400 dark:text-slate-400">pw: {account.password}</p>
                    </div>
                  )}
                  <Link to="/login" className="mt-4">
                    <Button size="sm" variant="secondary" fullWidth>
                      Login as {role.label.split(' ')[0]}
                      <ChevronRight className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PublicSectionHeader
            eyebrow="Platform Features"
            title="Everything in one place"
            description="From document uploads to financial reports — no spreadsheets, no guesswork."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SYSTEM_FEATURES.map((feature, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div
                  key={feature.title}
                  className="group premium-card card-hover p-5 sm:p-6 hover:ring-red-200/60 dark:hover:ring-red-500/30"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-emerald-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-lg shadow-red-600/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">{feature.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300 mt-1.5 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 mesh-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <PublicSectionHeader
            eyebrow="FAQ"
            title="Common questions"
            description="Quick answers for students and staff getting started."
          />

          <div className="space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="home-faq-item premium-card group"
              >
                <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 cursor-pointer list-none font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                  {item.q}
                  <ChevronRight className="w-5 h-5 text-red-500 shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-slate-500 dark:text-slate-300 leading-relaxed -mt-1">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Developer */}
      <section className="py-12 sm:py-16 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <DeveloperCredit variant="hero" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 relative overflow-hidden home-cta-glow">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.12)_0,_transparent_65%)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center text-white">
          <div className="inline-flex p-4 rounded-2xl bg-white/10 backdrop-blur-md mb-6 ring-1 ring-white/25 animate-float">
            <GraduationCap className="w-10 h-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Start your enrollment today
          </h2>
          <p className="mt-4 text-white/85 leading-relaxed font-medium max-w-xl mx-auto">
            New students — register in minutes and track every step. Staff — log in to manage applications,
            records, and payments from one dashboard.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <Button size="lg" className="!bg-white !text-slate-900 hover:!bg-red-50 !shadow-xl !font-bold !border-0 w-full sm:w-auto">
                <UserPlus className="w-5 h-5" />
                Register as Student
              </Button>
            </Link>
            <Link to="/login">
              <Button
                size="lg"
                variant="secondary"
                className="!bg-white/10 !text-white !border-white/35 hover:!bg-white/20 !font-bold w-full sm:w-auto backdrop-blur-md"
              >
                <LogIn className="w-5 h-5" />
                Login to Dashboard
              </Button>
            </Link>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 font-medium">
            <Calendar className="w-4 h-4" />
            1st Semester 2026–2027 · Enrollment period open
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
