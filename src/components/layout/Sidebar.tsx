import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap, LogOut, X, LayoutDashboard, Users, Settings, Calendar, FileText,
  BarChart3, Database, ClipboardList, CheckSquare, FileCheck, BookOpen, CreditCard,
  Receipt, Wallet, History, UserPlus, Upload, ListChecks, Bell, Download,
  ChevronLeft, ChevronRight, Zap, Shield, Wallet as WalletIcon,
} from 'lucide-react';
import { useAuth, getRoleLabel, getRoleDashboardPath } from '../../context/AuthContext';
import { useSidebar } from '../../context/SidebarContext';
import { useLogout } from '../../hooks/useLogout';
import { ROLE_ACCOUNTS } from '../../data/roleAccounts';
import type { NavItem, UserRole } from '../../types';
import DeveloperCredit from '../ui/DeveloperCredit';

const DASHBOARD_PATHS = ['/super-admin', '/registrar', '/cashier', '/student'];

const NAV_ICONS: Record<string, typeof LayoutDashboard> = {
  Dashboard: LayoutDashboard, 'Users & Roles': Users, 'Enrollment Settings': Settings,
  'School Year': Calendar, 'Enrollment Records': FileText, Reports: BarChart3,
  'Backup & Restore': Database, Applications: ClipboardList, 'Approve Enrollment': CheckSquare,
  'Verify Requirements': FileCheck, 'Section Assignment': Users, 'Subjects & Schedules': BookOpen,
  'Assess Fees': CreditCard, 'Record Payments': CreditCard, Receipts: Receipt, Balances: Wallet,
  Confirmations: CheckSquare, 'Financial Reports': BarChart3, 'Payment History': History,
  Apply: UserPlus, Documents: Upload, Subjects: ListChecks, Status: FileCheck,
  Schedule: Calendar, Fees: Wallet, Payments: CreditCard, Forms: Download, Notifications: Bell,
};

const ROLE_ICONS: Record<UserRole, typeof Shield> = {
  'super-admin': Shield, registrar: ClipboardList, cashier: WalletIcon, student: GraduationCap,
};

interface SidebarProps {
  navItems: NavItem[];
  roleColor: string;
}

export default function Sidebar({ navItems, roleColor }: SidebarProps) {
  const { user, quickLogin } = useAuth();
  const { isOpen, isCollapsed, isMobile, close, toggleCollapse } = useSidebar();
  const handleLogout = useLogout();
  const navigate = useNavigate();

  const handleRoleSwitch = (role: UserRole) => {
    quickLogin(role);
    navigate(getRoleDashboardPath(role));
    if (isMobile) close();
  };

  const sidebarWidth = isCollapsed && !isMobile ? 'w-[76px]' : 'w-72';
  const showLabels = !isCollapsed || isMobile;

  const sidebarContent = (
    <aside className={`flex flex-col h-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white shadow-2xl transition-all duration-300 ease-in-out ${sidebarWidth}`}>
      {/* Header */}
      <div className={`flex items-center gap-3 p-4 border-b border-white/10 shrink-0 ${isCollapsed && !isMobile ? 'justify-center' : ''}`}>
        <div className={`p-2.5 rounded-xl ${roleColor} shadow-lg shadow-black/30 shrink-0 ring-2 ring-white/20`}>
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        {showLabels && (
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-extrabold truncate">School Enrollment</h1>
            <p className="text-xs text-slate-400 truncate">{user ? getRoleLabel(user.role) : ''}</p>
          </div>
        )}
        {isMobile && (
          <button onClick={close} className="p-2 hover:bg-white/10 rounded-xl shrink-0 transition-colors" aria-label="Close sidebar">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-1">
        {showLabels && (
          <p className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Menu</p>
        )}
        {navItems.map((item) => {
          const Icon = NAV_ICONS[item.label] || LayoutDashboard;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={DASHBOARD_PATHS.includes(item.path)}
              onClick={() => isMobile && close()}
              title={item.label}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isCollapsed && !isMobile ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/40 ring-1 ring-red-400/40 scale-[1.02]'
                    : 'text-slate-400 hover:bg-white/10 hover:text-white hover:translate-x-0.5'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {showLabels && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Role quick access */}
      <div className="p-3 border-t border-white/10 shrink-0">
        {showLabels && (
          <p className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-400" />
            Quick Access
          </p>
        )}
        <div className="space-y-1">
          {ROLE_ACCOUNTS.map((account) => {
            const Icon = ROLE_ICONS[account.role];
            const isActive = user?.role === account.role;
            return (
              <button
                key={account.role}
                type="button"
                onClick={() => handleRoleSwitch(account.role)}
                title={account.label}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  isCollapsed && !isMobile ? 'justify-center' : ''
                } ${
                  isActive
                    ? `${account.color} text-white shadow-md ring-1 ring-white/20`
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {showLabels && <span className="truncate">{account.label}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Developer credit */}
      {showLabels && <DeveloperCredit variant="sidebar" />}

      {/* User footer */}
      <div className="p-3 border-t border-white/10 shrink-0 bg-black/20">
        {showLabels && user && (
          <div className="px-3 py-2 mb-2 rounded-xl bg-white/5">
            <p className="text-sm font-bold truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        )}
        <div className={`flex gap-2 ${isCollapsed && !isMobile ? 'flex-col items-center' : ''}`}>
          {!isMobile && (
            <button
              onClick={toggleCollapse}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-white/10 hover:text-white rounded-xl transition-all"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              {showLabels && <span>{isCollapsed ? 'Expand' : 'Collapse'}</span>}
            </button>
          )}
          <button
            onClick={handleLogout}
            title="Logout"
            className={`flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 rounded-xl transition-all ${
              isCollapsed && !isMobile ? 'w-full' : 'flex-1'
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {showLabels && <span>Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );

  if (isMobile) {
    return (
      <>
        {isOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" onClick={close} />
            <div className="absolute inset-y-0 left-0 h-full animate-slide-in-left shadow-2xl">{sidebarContent}</div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`hidden lg:block shrink-0 transition-all duration-300 ease-in-out ${isOpen ? sidebarWidth : 'w-0 overflow-hidden'}`}>
      {isOpen && sidebarContent}
    </div>
  );
}
