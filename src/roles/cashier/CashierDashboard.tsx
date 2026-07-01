import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DashboardWelcome from '../../components/ui/DashboardWelcome';
import SectionHeader from '../../components/ui/SectionHeader';
import StatCard from '../../components/ui/StatCard';
import QuickLinkCard from '../../components/ui/Card';
import { CashierCharts } from '../../components/charts/Charts';
import { cashierNav, ROLE_COLOR } from './nav';
import { CreditCard, Receipt, Wallet, BarChart3 } from 'lucide-react';

export default function CashierDashboard() {
  const links = [
    { label: 'Record Payment', path: '/cashier/payments', icon: CreditCard, color: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white', gradient: 'from-emerald-500/10 to-teal-500/10' },
    { label: 'Generate Receipt', path: '/cashier/receipts', icon: Receipt, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-emerald-500/10' },
    { label: 'View Balances', path: '/cashier/balances', icon: Wallet, color: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white', gradient: 'from-orange-500/10 to-amber-500/10' },
    { label: 'Financial Reports', path: '/cashier/reports', icon: BarChart3, color: 'bg-gradient-to-br from-red-500 to-rose-600 text-white', gradient: 'from-red-500/10 to-rose-500/10' },
  ];

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <DashboardWelcome subtitle="Process payments, issue receipts, and track collections effortlessly." />
      <PageHeader title="Cashier Dashboard" description="Finance and payment management overview" badge="Finance" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard index={0} label="Today's Collections" value="₱125,400" change="+12% vs yesterday" trend="up" />
        <StatCard index={1} label="Pending Payments" value="34" change="₱892,000 total" trend="neutral" />
        <StatCard index={2} label="Receipts Issued" value="18" change="Today" trend="up" />
        <StatCard index={3} label="Outstanding Balance" value="₱1.2M" change="Across 156 students" trend="down" />
      </div>

      <SectionHeader eyebrow="Analytics" title="Financial Overview" description="Collections, payments, and revenue trends" />
      <CashierCharts />

      <SectionHeader eyebrow="Shortcuts" title="Quick Actions" className="mt-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {links.map((link) => (
          <QuickLinkCard key={link.path} {...link} />
        ))}
      </div>
    </DashboardLayout>
  );
}
