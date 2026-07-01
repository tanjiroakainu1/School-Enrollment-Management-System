import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DashboardWelcome from '../../components/ui/DashboardWelcome';
import SectionHeader from '../../components/ui/SectionHeader';
import StatCard from '../../components/ui/StatCard';
import QuickLinkCard from '../../components/ui/Card';
import { studentNav, ROLE_COLOR } from './nav';
import { FileText, Calendar, CreditCard, Bell } from 'lucide-react';

export default function StudentDashboard() {
  const links = [
    { label: 'Submit Application', path: '/student/apply', icon: FileText, color: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white', gradient: 'from-orange-500/10 to-amber-500/10' },
    { label: 'View Schedule', path: '/student/schedule', icon: Calendar, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-emerald-500/10' },
    { label: 'Check Fees', path: '/student/fees', icon: CreditCard, color: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white', gradient: 'from-emerald-500/10 to-teal-500/10' },
    { label: 'Notifications', path: '/student/notifications', icon: Bell, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-rose-500/10' },
  ];

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <DashboardWelcome subtitle="Your enrollment portal — track status, fees, schedule, and more." />
      <PageHeader title="Student Portal" description="Your enrollment dashboard" badge="Student" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-10">
        <StatCard index={0} label="Enrollment Status" value="Enrolled" trend="neutral" change="1st Sem 2026-2027" />
        <StatCard index={1} label="Units Enrolled" value="9" trend="neutral" change="3 subjects" />
        <StatCard index={2} label="Fee Balance" value="₱15,000" trend="down" change="Due Jul 15" />
        <StatCard index={3} label="Unread Notifications" value="2" trend="up" change="View all" />
      </div>

      <SectionHeader eyebrow="Shortcuts" title="Quick Actions" description="Everything you need in one tap" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {links.map((link) => (
          <QuickLinkCard key={link.path} {...link} />
        ))}
      </div>
    </DashboardLayout>
  );
}
