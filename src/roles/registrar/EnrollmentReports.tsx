import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import StatCard from '../../components/ui/StatCard';
import { EnrollmentReportsCharts } from '../../components/charts/Charts';
import { registrarNav, ROLE_COLOR } from './nav';
import { Download } from 'lucide-react';

export default function EnrollmentReports() {
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 1500);
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Reports" description="Generate enrollment analytics and reports" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard label="Total Enrolled" value="1,842" trend="up" change="This semester" />
        <StatCard label="New Students" value="412" trend="up" change="1st year" />
        <StatCard label="Retention Rate" value="92%" trend="up" change="vs last year" />
      </div>

      <EnrollmentReportsCharts />

      <div className="premium-card p-5 sm:p-6 max-w-lg">
        <h3 className="font-extrabold text-slate-900 dark:text-slate-100 mb-2">Generate Enrollment Report</h3>
        <p className="text-sm text-slate-500 dark:text-slate-300 mb-4">Includes enrollment by program, section, and status for the current semester.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={generate} disabled={loading}>{loading ? 'Generating...' : 'Generate Report'}</Button>
          {generated && <Button variant="secondary"><Download className="w-4 h-4 mr-1" /> Download PDF</Button>}
        </div>
      </div>
    </DashboardLayout>
  );
}
