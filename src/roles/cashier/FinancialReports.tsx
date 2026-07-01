import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import StatCard from '../../components/ui/StatCard';
import { FinancialReportsCharts } from '../../components/charts/Charts';
import { cashierNav, ROLE_COLOR } from './nav';
import { Download } from 'lucide-react';

export default function FinancialReports() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1500);
  };

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Financial Reports" description="Generate financial and collection reports" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard label="Total Collections" value="₱4.2M" trend="up" change="This semester" />
        <StatCard label="Outstanding" value="₱1.2M" trend="down" change="156 students" />
        <StatCard label="Collection Rate" value="78%" trend="up" change="+5% vs last sem" />
        <StatCard label="Today's Total" value="₱125,400" trend="up" change="18 transactions" />
      </div>

      <FinancialReportsCharts />

      <div className="premium-card p-5 sm:p-6 max-w-lg">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 mb-2">Generate Financial Report</h3>
        <p className="text-sm text-slate-500 dark:text-slate-300 mb-4">Daily, weekly, or semester collection summary with breakdown by fee type.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={generate} disabled={loading}>{loading ? 'Generating...' : 'Generate Report'}</Button>
          {done && <Button variant="secondary"><Download className="w-4 h-4 mr-1" /> Download PDF</Button>}
        </div>
      </div>
    </DashboardLayout>
  );
}
