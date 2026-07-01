import type { ReactNode } from 'react';
import { SidebarProvider } from '../../context/SidebarContext';
import Header from './Header';
import Sidebar from './Sidebar';
import DeveloperCredit from '../ui/DeveloperCredit';
import type { NavItem } from '../../types';

interface DashboardLayoutProps {
  children: ReactNode;
  navItems: NavItem[];
  roleColor: string;
}

function DashboardShell({ children, navItems, roleColor }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen min-h-dvh mesh-bg relative overflow-hidden">
      <div className="page-orb w-96 h-96 bg-red-400/20 -top-48 -right-48 hidden lg:block" />
      <div className="page-orb w-80 h-80 bg-rose-400/15 top-1/3 -left-40 hidden lg:block" />
      <div className="page-orb w-64 h-64 bg-emerald-400/10 bottom-20 right-1/4 hidden xl:block" />

      <Sidebar navItems={navItems} roleColor={roleColor} />

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Header roleColor={roleColor} />
        <main className="flex-1 px-3 sm:px-6 py-5 sm:py-8 lg:py-10 overflow-x-hidden flex flex-col">
          <div className="max-w-7xl mx-auto w-full flex-1">{children}</div>
          <div className="max-w-7xl mx-auto w-full mt-8 sm:mt-10 pt-6 border-t border-slate-200/60 dark:border-slate-700/60">
            <DeveloperCredit variant="dashboard" />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout(props: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <DashboardShell {...props} />
    </SidebarProvider>
  );
}
