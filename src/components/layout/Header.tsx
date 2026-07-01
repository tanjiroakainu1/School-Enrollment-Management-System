import { Menu, Sparkles, LogOut } from 'lucide-react';
import { useAuth, getRoleLabel } from '../../context/AuthContext';
import { useSidebar } from '../../context/SidebarContext';
import { useLogout } from '../../hooks/useLogout';
import ThemeToggle from '../ui/ThemeToggle';

interface HeaderProps {
  roleColor: string;
}

export default function Header({ roleColor }: HeaderProps) {
  const { user } = useAuth();
  const { toggle, isMobile, isCollapsed } = useSidebar();
  const handleLogout = useLogout();

  return (
    <header className="glass border-b border-white/60 dark:border-slate-700/60 shadow-sm sticky top-0 z-40 shrink-0">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/40 dark:via-red-400/30 to-transparent" />
      <div className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-6 gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <button
            onClick={toggle}
            className="p-2.5 text-slate-700 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 active:scale-95 rounded-xl transition-all duration-200 shrink-0 shadow-md shadow-slate-200/50 dark:shadow-black/20 ring-1 ring-slate-200/60 dark:ring-slate-600/60 hover:ring-red-200 dark:hover:ring-red-500/40"
            aria-label="Toggle sidebar menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 hidden sm:block shrink-0" />
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100 truncate">
                {user ? getRoleLabel(user.role) : 'School Enrollment'}
              </h1>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-300 truncate hidden sm:block">
              {isMobile ? 'Tap ☰ to open navigation' : isCollapsed ? 'Sidebar collapsed' : 'Enrollment Management System'}
            </p>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <ThemeToggle size="sm" />
            <div className="hidden md:flex items-center gap-2.5">
              <div className={`relative w-9 h-9 rounded-xl ${roleColor} flex items-center justify-center text-white text-sm font-extrabold shadow-lg ring-2 ring-white`}>
                {user.name.charAt(0)}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-white" />
              </div>
              <div className="text-right max-w-[140px] lg:max-w-[180px]">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{user.name}</p>
                <p className="text-[11px] text-slate-400 dark:text-slate-300 truncate">{user.email}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-rose-600 dark:text-rose-400 hover:text-white bg-rose-50 dark:bg-rose-950/50 hover:bg-gradient-to-r hover:from-rose-500 hover:to-red-600 rounded-xl transition-all duration-200 ring-1 ring-rose-200/80 dark:ring-rose-800/60 hover:ring-rose-400 active:scale-95 shadow-sm hover:shadow-md hover:shadow-rose-500/25"
              aria-label="Logout"
              title="Sign out"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
