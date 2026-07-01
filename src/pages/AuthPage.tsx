import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, LogIn, UserPlus, Eye, EyeOff, Mail, Lock, User, ArrowLeft, Home } from 'lucide-react';
import { useAuth, getRoleDashboardPath } from '../context/AuthContext';
import { ROLE_ACCOUNTS, getRoleAccount } from '../data/roleAccounts';
import type { UserRole } from '../types';
import Button from '../components/ui/Button';
import RoleQuickAccess from '../components/auth/RoleQuickAccess';
import DeveloperCredit from '../components/ui/DeveloperCredit';
import ThemeToggle from '../components/ui/ThemeToggle';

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
  const { login, register, quickLogin } = useAuth();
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

  const handleQuickLogin = (r: UserRole) => {
    quickLogin(r);
    navigate(getRoleDashboardPath(r));
  };

  const inputClass =
    'w-full pl-10 pr-4 py-3 text-sm sm:text-base border border-gray-200 dark:border-slate-600 rounded-xl bg-gray-50/50 dark:bg-slate-800/90 text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-red-500/30 focus:border-red-500 outline-none transition-all';

  return (
    <div className="min-h-screen mesh-bg-dark flex flex-col lg:flex-row">
      {/* Brand panel */}
      <div className="lg:w-[42%] xl:w-[38%] flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-10 lg:py-0 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative z-10 max-w-md mx-auto lg:mx-0">
          <Link to="/home" className="inline-flex items-center gap-1.5 text-sm text-red-200/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="inline-flex p-3.5 bg-white/10 backdrop-blur rounded-2xl mb-6 ring-1 ring-white/20">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            School Enrollment Management System
          </h1>
          <p className="text-red-200/80 mt-4 text-sm sm:text-base leading-relaxed">
            Streamline enrollment, manage applications, process payments, and track academic records — all in one place.
          </p>
          <div className="mt-8 hidden lg:grid grid-cols-2 gap-3">
            {ROLE_ACCOUNTS.map((a) => (
              <div key={a.role} className="bg-white/5 backdrop-blur rounded-xl p-3 ring-1 ring-white/10">
                <p className="text-xs font-semibold text-white/90">{a.label}</p>
                <p className="text-[10px] text-red-200/60 mt-0.5 font-mono">{a.email}</p>
              </div>
            ))}
          </div>
          <DeveloperCredit variant="auth" />
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-gray-50/95 dark:bg-slate-900/95 lg:rounded-l-[2.5rem] lg:shadow-2xl overflow-y-auto relative">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-10 lg:right-10 z-10">
          <ThemeToggle />
        </div>
        <div className="w-full max-w-lg space-y-6">
          <Link to="/home" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors lg:hidden">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          {/* Tabs */}
          <div className="flex bg-white dark:bg-slate-800 rounded-2xl p-1.5 shadow-xl border border-slate-100/80 dark:border-slate-700/80 ring-1 ring-slate-200/50 dark:ring-slate-600/50">
            <button
              type="button"
              onClick={() => { setTab('login'); setError(''); setSuccess(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                tab === 'login' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 dark:text-slate-300 hover:text-gray-700 dark:hover:text-slate-200'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Login
            </button>
            <button
              type="button"
              onClick={() => { setTab('register'); setError(''); setSuccess(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                tab === 'register' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 dark:text-slate-300 hover:text-gray-700 dark:hover:text-slate-200'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Register
            </button>
          </div>

          <div className="premium-card shadow-2xl p-5 sm:p-8 glow-blue">
            {tab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-slate-100">Welcome back</h2>
                  <p className="text-sm text-gray-500 dark:text-slate-300 mt-1">Sign in with your role credentials</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-2">Select Role</label>
                  <div className="grid grid-cols-2 gap-2">
                    {ROLE_ACCOUNTS.map((a) => (
                      <button
                        key={a.role}
                        type="button"
                        onClick={() => fillRole(a.role)}
                        className={`p-3 rounded-xl border-2 text-left transition-all ${
                          role === a.role
                            ? `${a.lightBg} border-current ${a.lightText} ring-1 ${a.ring}`
                            : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600 bg-gray-50/50 dark:bg-slate-800/50'
                        }`}
                      >
                        <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-slate-100">{a.label}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">{a.email}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Email</label>
                  <Mail className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className={inputClass} placeholder="you@school.edu" required />
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Password</label>
                  <Lock className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                    className={`${inputClass} pr-11`} placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[2.15rem] text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {error && <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">{error}</p>}

                <Button type="submit" variant="primary" size="md" fullWidth>
                  Sign In
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-slate-100">Create account</h2>
                  <p className="text-sm text-gray-500 dark:text-slate-300 mt-1">Register as a new student applicant</p>
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Full Name</label>
                  <User className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                  <input value={name} onChange={(e) => setName(e.target.value)}
                    className={inputClass} placeholder="Juan Dela Cruz" required />
                </div>

                <div className="relative">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Email</label>
                  <Mail className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className={inputClass} placeholder="you@email.com" required />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Password</label>
                    <Lock className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                      className={inputClass} placeholder="Min 6 chars" required minLength={6} />
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 dark:text-slate-200 uppercase tracking-wide mb-1.5">Confirm</label>
                    <Lock className="absolute left-3 top-[2.15rem] w-4 h-4 text-gray-400" />
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                      className={inputClass} placeholder="Repeat password" required />
                  </div>
                </div>

                {error && <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">{error}</p>}
                {success && <p className="text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/40 px-3 py-2 rounded-lg">{success}</p>}

                <Button type="submit" variant="primary" size="md" fullWidth>
                  Create Student Account
                </Button>

                <p className="text-xs text-center text-gray-400 dark:text-slate-300">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setTab('login')} className="text-red-600 font-medium hover:underline">
                    Sign in
                  </button>
                </p>
              </form>
            )}
          </div>

          {/* Quick access — login only */}
          {tab === 'login' && (
            <div className="premium-card shadow-xl p-5 sm:p-6">
              <RoleQuickAccess variant="full" />
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ROLE_ACCOUNTS.map((a) => (
                  <Button key={a.role} size="sm" variant="secondary" onClick={() => handleQuickLogin(a.role)} fullWidth>
                    {a.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
          <div className="lg:hidden pt-2">
            <DeveloperCredit variant="dashboard" />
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
