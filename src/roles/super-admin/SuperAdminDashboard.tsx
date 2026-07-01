import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DashboardWelcome from '../../components/ui/DashboardWelcome';
import SectionHeader from '../../components/ui/SectionHeader';
import StatCard from '../../components/ui/StatCard';
import QuickLinkCard from '../../components/ui/Card';
import { SuperAdminCharts } from '../../components/charts/Charts';
import { superAdminNav, ROLE_COLOR } from './nav';
import { Users, FileText, Settings, Database } from 'lucide-react';

export default function SuperAdminDashboard() {
  const quickLinks = [
    { label: 'Manage Users', path: '/super-admin/users', icon: Users, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-rose-500/10' },
    { label: 'Enrollment Records', path: '/super-admin/enrollments', icon: FileText, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-emerald-500/10' },
    { label: 'System Settings', path: '/super-admin/settings', icon: Settings, color: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white', gradient: 'from-emerald-500/10 to-teal-500/10' },
    { label: 'Backup Data', path: '/super-admin/backup', icon: Database, color: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white', gradient: 'from-orange-500/10 to-amber-500/10' },
  ];

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <DashboardWelcome subtitle="Monitor users, enrollments, and system health from one command center." />
      <PageHeader title="Super Admin Dashboard" description="System-wide overview and administration" badge="Admin" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard index={0} label="Total Users" value="248" change="+12 this month" trend="up" />
        <StatCard index={1} label="Active Enrollments" value="1,842" change="+5.2%" trend="up" />
        <StatCard index={2} label="Pending Applications" value="67" change="-3 from last week" trend="down" />
        <StatCard index={3} label="System Uptime" value="99.9%" change="Last 30 days" trend="neutral" />
      </div>

      <SectionHeader eyebrow="Analytics" title="System Overview" description="Live enrollment and revenue metrics" className="mt-2" />
      <SuperAdminCharts />

      <SectionHeader eyebrow="Shortcuts" title="Quick Actions" description="Jump to key admin tools" className="mt-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
        {quickLinks.map((link) => (
          <QuickLinkCard key={link.path} {...link} />
        ))}
      </div>
    </DashboardLayout>
  );
}
