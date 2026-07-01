import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Home,
  Sparkles,
  Shield,
  ClipboardList,
  Wallet,
  GraduationCap,
} from 'lucide-react';
import { useAuth, getRoleDashboardPath } from '../context/AuthContext';
import { ROLE_ACCOUNTS, getRoleAccount } from '../data/roleAccounts';
import type { UserRole } from '../types';
import Button from '../components/ui/Button';
import RoleQuickAccess from '../components/auth/RoleQuickAccess';
import AuthBrandPanel from '../components/auth/AuthBrandPanel';
import DeveloperCredit from '../components/ui/DeveloperCredit';
import ThemeToggle from '../components/ui/ThemeToggle';

const ROLE_ICONS: Record<UserRole, typeof Shield> = {
  'super-admin': Shield,
  registrar: ClipboardList,
  cashier: Wallet,
  student: GraduationCap,
};

type AuthTab = 'login' | 'register';

export default function AuthPage({ initialTab = 'login' }: { initialTab?: AuthTab }) {
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const fillRole = (r: UserRole) => {
    const account = getRoleAccount(r);
    setRole(r);
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = login(email, password, role);
    if (result.success) {
      navigate(getRoleDashboardPath(role));
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const result = register({ name, email, password });
    if (result.success) {
      setSuccess('Account created! Redirecting to student dashboard...');
      setTimeout(() => navigate('/student'), 1200);
    } else {
      setError(result.error || 'Registration failed');
    }
  };

  const switchTab = (next: AuthTab) => {
    setTab(next);
    setError('');
    setSuccess('');
    navigate(next === 'login' ? '/login' : '/register', { replace: true });
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col lg:flex-row bg-slate-100 dark:bg-slate-950">
      {/* Brand panel */}
      <div className="lg:w-[44%] xl:w-[40%] shrink-0">
        <AuthBrandPanel mode={tab} />
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col min-h-0 relative">
        <div className="absolute inset-0 mesh-bg pointer-events-none opacity-80 dark:opacity-40" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors lg:hidden"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
          <div className="ml-auto">
            <ThemeToggle size="sm" />
          </div>
        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-6 sm:py-10 overflow-y-auto">
          <div className="w-full max-w-[440px] space-y-5 sm:space-y-6 animate-fade-in-up">
            {/* Tab switcher */}
            <div className="auth-tab-switcher p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => switchTab('login')}
                className={`auth-tab flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  tab === 'login' ? 'auth-tab-active' : 'auth-tab-inactive'
                }`}
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
              <button
                type="button"
                onClick={() => switchTab('register')}
                className={`auth-tab flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  tab === 'register' ? 'auth-tab-active' : 'auth-tab-inactive'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Register
              </button>
            </div>

            {/* Main form card */}
            <div className="auth-form-card premium-card p-6 sm:p-8">
              {tab === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
                      <Sparkles className="w-3 h-3" />
                      Staff & Student
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
                      Sign in to your account
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Select a role and enter your credentials
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5">
                      Select role
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {ROLE_ACCOUNTS.map((a) => {
                        const Icon = ROLE_ICONS[a.role];
                        const selected = role === a.role;
                        return (
                          <button
                            key={a.role}
                            type="button"
                            onClick={() => fillRole(a.role)}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                              selected
                                ? `${a.lightBg} border-transparent ring-2 ${a.ring} shadow-md`
                                : 'border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:border-red-200 dark:hover:border-red-500/30'
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg ${a.color} shrink-0`}>
                              <Icon className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                              {a.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="field-input !pl-10"
                          placeholder="you@school.edu"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="field-input !pl-10 !pr-11"
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-0.5"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-100 dark:border-red-900/50 px-3.5 py-2.5 rounded-xl font-medium">
                      {error}
                    </p>
                  )}

                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
                      <GraduationCap className="w-3 h-3" />
                      New Applicant
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
                      Create student account
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Register to start your enrollment application
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Full name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="field-input !pl-10"
                          placeholder="Juan Dela Cruz"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="field-input !pl-10"
                          placeholder="you@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="field-input !pl-10"
                            placeholder="Min 6 chars"
                            required
                            minLength={6}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                          Confirm
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="field-input !pl-10"
                            placeholder="Repeat"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-100 dark:border-red-900/50 px-3.5 py-2.5 rounded-xl font-medium">
                      {error}
                    </p>
                  )}
                  {success && (
                    <p className="text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/50 px-3.5 py-2.5 rounded-xl font-medium">
                      {success}
                    </p>
                  )}

                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    <UserPlus className="w-5 h-5" />
                    Create Student Account
                  </Button>

                  <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => switchTab('login')}
                      className="text-red-600 dark:text-red-400 font-bold hover:underline"
                    >
                      Sign in instead
                    </button>
                  </p>
                </form>
              )}
            </div>

            {/* Quick access — login only */}
            {tab === 'login' && (
              <div className="auth-quick-card premium-card p-5 sm:p-6">
                <RoleQuickAccess variant="auth" />
              </div>
            )}

            {/* Register perks — mobile */}
            {tab === 'register' && (
              <div className="auth-quick-card premium-card p-5 sm:p-6 lg:hidden">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                  What you get
                </p>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Submit enrollment applications online
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Upload documents & track status
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    View fees, schedule & notifications
                  </li>
                </ul>
              </div>
            )}

            <div className="lg:hidden pb-4">
              <DeveloperCredit variant="dashboard" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  return <AuthPage initialTab="login" />;
}

export function RegisterPage() {
  return <AuthPage initialTab="register" />;
}
