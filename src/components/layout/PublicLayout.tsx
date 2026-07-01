import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X, LogIn, UserPlus, Home, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import DeveloperCredit from '../ui/DeveloperCredit';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';

interface PublicLayoutProps {
  children: ReactNode;
}

const NAV_LINKS = [
  { to: '/home', label: 'Home', icon: Home, end: true },
  { to: '/login', label: 'Login', icon: LogIn, end: false },
  { to: '/register', label: 'Register', icon: UserPlus, end: false },
];

export default function PublicLayout({ children }: PublicLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/30'
        : 'text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="page-orb w-72 h-72 bg-red-400/15 -top-36 right-0 pointer-events-none" />
      <div className="page-orb w-64 h-64 bg-emerald-400/10 bottom-1/4 -left-32 pointer-events-none" />

      <header className="sticky top-0 z-50 glass border-b border-white/60 dark:border-slate-700/60 shadow-sm">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-emerald-500/30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-[4.25rem]">
            <Link to="/home" className="flex items-center gap-3 min-w-0 group">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-emerald-600 shadow-lg shadow-red-600/30 group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-50 truncate">School Enrollment</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-300 hidden sm:block font-medium">
                  Management System
                </p>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </NavLink>
              ))}
              <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1" />
              <ThemeToggle size="sm" />
              <Link to="/login">
                <Button size="sm" variant="ghost" className="!font-bold">
                  <LogIn className="w-4 h-4" />
                  Staff
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="!font-bold">
                  Apply Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle size="sm" />
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2.5 text-slate-700 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 rounded-xl shadow-md ring-1 ring-slate-200/80 dark:ring-slate-600/60 transition-all active:scale-95"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="lg:hidden pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 animate-fade-in-up">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={linkClass}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </NavLink>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <Button size="sm" variant="secondary" fullWidth>
                    <LogIn className="w-4 h-4" />
                    Staff Login
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  <Button size="sm" fullWidth>
                    Apply
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1 relative z-10">{children}</main>

      <footer className="footer-dark-zone relative bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(220,38,38,0.12)_0,_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.08)_0,_transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 via-rose-600 to-emerald-600 shadow-lg">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-lg text-white">School Enrollment System</span>
              </div>
              <p className="text-sm footer-muted leading-relaxed max-w-md">
                A complete platform for managing student enrollment — from online application to payment
                and official enrollment. Built for students, staff, and administrators.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 ring-1 ring-white/15 text-white/80">
                  SY 2026–2027
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 ring-1 ring-emerald-400/30 text-emerald-200">
                  Enrollment Open
                </span>
              </div>
            </div>
            <div>
              <h4 className="footer-heading text-xs font-bold uppercase tracking-widest mb-4">Quick Links</h4>
              <div className="space-y-2.5">
                {[
                  { to: '/home', l: 'Home' },
                  { to: '/register', l: 'Apply as Student' },
                  { to: '/login', l: 'Staff Login' },
                ].map((x) => (
                  <Link
                    key={x.to}
                    to={x.to}
                    className="block text-sm footer-muted hover:text-white hover:translate-x-1 transition-all font-medium"
                  >
                    {x.l}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="footer-heading text-xs font-bold uppercase tracking-widest mb-4">User Roles</h4>
              <div className="space-y-2 text-sm footer-muted">
                {['Super Admin', 'Registrar', 'Cashier', 'Student / Applicant'].map((r) => (
                  <p key={r} className="hover:text-white transition-colors font-medium">{r}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/15 mt-10 pt-8 space-y-6">
            <DeveloperCredit variant="footer" />
            <p className="text-center text-xs footer-faint font-medium">
              © 2026 School Enrollment Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
