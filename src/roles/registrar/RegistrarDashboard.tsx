import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DashboardWelcome from '../../components/ui/DashboardWelcome';
import SectionHeader from '../../components/ui/SectionHeader';
import StatCard from '../../components/ui/StatCard';
import QuickLinkCard from '../../components/ui/Card';
import { RegistrarCharts } from '../../components/charts/Charts';
import { registrarNav, ROLE_COLOR } from './nav';
import { ClipboardList, CheckSquare, FileCheck, Users } from 'lucide-react';

export default function RegistrarDashboard() {
  const links = [
    { label: 'Review Applications', path: '/registrar/applications', icon: ClipboardList, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-emerald-500/10' },
    { label: 'Approve Enrollment', path: '/registrar/approve', icon: CheckSquare, color: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white', gradient: 'from-emerald-500/10 to-teal-500/10' },
    { label: 'Verify Documents', path: '/registrar/requirements', icon: FileCheck, color: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white', gradient: 'from-orange-500/10 to-amber-500/10' },
    { label: 'Assign Sections', path: '/registrar/sections', icon: Users, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-rose-500/10' },
  ];

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <DashboardWelcome subtitle="Track applications, approvals, and enrollment progress in real time." />
      <PageHeader title="Registrar Dashboard" description="Enrollment management overview" badge="Registrar" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard index={0} label="Pending Applications" value="23" change="5 urgent" trend="up" />
        <StatCard index={1} label="Approved Today" value="8" change="+3 vs yesterday" trend="up" />
        <StatCard index={2} label="Documents to Verify" value="15" trend="neutral" change="Awaiting review" />
        <StatCard index={3} label="Sections Available" value="42" trend="neutral" change="8 full" />
      </div>

      <SectionHeader eyebrow="Analytics" title="Enrollment Pipeline" description="Application status and weekly activity" />
      <RegistrarCharts />

      <SectionHeader eyebrow="Shortcuts" title="Quick Actions" className="mt-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {links.map((link) => (
          <QuickLinkCard key={link.path} {...link} />
        ))}
      </div>
    </DashboardLayout>
  );
}
