import { useNavigate } from 'react-router-dom';
import { useAuth, getRoleDashboardPath } from '../../context/AuthContext';
import { ROLE_ACCOUNTS } from '../../data/roleAccounts';
import type { UserRole } from '../../types';
import {
  Shield,
  ClipboardList,
  Wallet,
  GraduationCap,
  Zap,
  ArrowRight,
} from 'lucide-react';

const ROLE_ICONS: Record<UserRole, typeof Shield> = {
  'super-admin': Shield,
  registrar: ClipboardList,
  cashier: Wallet,
  student: GraduationCap,
};

interface RoleQuickAccessProps {
  variant?: 'compact' | 'full' | 'auth';
  showTitle?: boolean;
}

export default function RoleQuickAccess({ variant = 'compact', showTitle = true }: RoleQuickAccessProps) {
  const { user, quickLogin } = useAuth();
  const navigate = useNavigate();

  const handleSwitch = (role: UserRole) => {
    quickLogin(role);
    navigate(getRoleDashboardPath(role));
  };

  if (variant === 'auth' || variant === 'full') {
    return (
      <div className="w-full">
        {showTitle && (
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-md">
                <Zap className="w-4 h-4 text-white" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Quick Access</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">One-click demo login</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {ROLE_ACCOUNTS.map((account) => {
            const Icon = ROLE_ICONS[account.role];
            const isActive = user?.role === account.role;
            return (
              <button
                key={account.role}
                type="button"
                onClick={() => handleSwitch(account.role)}
                className={`group relative flex flex-col items-start text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
                  isActive
                    ? `${account.lightBg} border-transparent ring-2 ${account.ring} shadow-lg`
                    : 'bg-slate-50/80 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-600/60 hover:border-red-200 dark:hover:border-red-500/40 hover:shadow-lg hover:shadow-red-500/5'
                }`}
              >
                <div className="flex items-center gap-2.5 w-full">
                  <div className={`p-2 rounded-xl ${account.color} shadow-md shrink-0`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 truncate">
                      {account.label}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate mt-0.5">
                      {account.email}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-500 group-hover:text-red-500 dark:group-hover:text-red-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
                {isActive && (
                  <span className="absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wide bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded-md shadow-sm">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-0.5">
          <span className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1 shrink-0">
            <Zap className="w-3 h-3 text-amber-500" />
            Roles
          </span>
          {ROLE_ACCOUNTS.map((account) => {
            const Icon = ROLE_ICONS[account.role];
            const isActive = user?.role === account.role;
            return (
              <button
                key={account.role}
                type="button"
                onClick={() => handleSwitch(account.role)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? `${account.color} text-white shadow-md scale-105`
                    : `${account.lightBg} ${account.lightText} hover:shadow-sm`
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {account.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
