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
} from 'lucide-react';

const ROLE_ICONS: Record<UserRole, typeof Shield> = {
  'super-admin': Shield,
  registrar: ClipboardList,
  cashier: Wallet,
  student: GraduationCap,
};

interface RoleQuickAccessProps {
  variant?: 'compact' | 'full';
  showTitle?: boolean;
}

export default function RoleQuickAccess({ variant = 'compact', showTitle = true }: RoleQuickAccessProps) {
  const { user, quickLogin } = useAuth();
  const navigate = useNavigate();

  const handleSwitch = (role: UserRole) => {
    quickLogin(role);
    navigate(getRoleDashboardPath(role));
  };

  if (variant === 'full') {
    return (
      <div className="w-full">
        {showTitle && (
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Quick Access — All Roles</h3>
          </div>
        )}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
          {ROLE_ACCOUNTS.map((account) => {
            const Icon = ROLE_ICONS[account.role];
            const isActive = user?.role === account.role;
            return (
              <button
                key={account.role}
                type="button"
                onClick={() => handleSwitch(account.role)}
                className={`group relative text-left p-4 rounded-2xl border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] ${
                  isActive
                    ? `${account.lightBg} border-current ${account.lightText} shadow-lg ring-2 ${account.ring}`
                    : 'premium-card border-slate-200/80 dark:border-slate-600/80 hover:border-red-200 dark:hover:border-red-500/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-xl ${account.color} shadow-sm`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900 dark:text-slate-100 truncate">{account.label}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-300 mt-0.5 line-clamp-2">{account.description}</p>
                    <div className="mt-2 space-y-0.5">
                      <p className="text-[10px] text-gray-400 font-mono truncate">{account.email}</p>
                      <p className="text-[10px] text-gray-400 font-mono">pw: {account.password}</p>
                    </div>
                  </div>
                </div>
                {isActive && (
                  <span className="absolute top-2 right-2 text-[10px] font-bold uppercase tracking-wide bg-white/80 dark:bg-slate-700/80 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                )}
                <span className={`mt-3 block text-center text-xs font-medium py-1.5 rounded-lg transition-colors ${
                  isActive ? `${account.color} text-white` : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 group-hover:bg-gray-200 dark:group-hover:bg-slate-600'
                }`}>
                  {isActive ? 'Current Dashboard' : `Open ${account.label}`}
                </span>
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
