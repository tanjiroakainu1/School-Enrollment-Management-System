import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import StatCard from '../../components/ui/StatCard';
import { SystemReportsCharts } from '../../components/charts/Charts';
import { superAdminNav, ROLE_COLOR } from './nav';
import { Download, FileBarChart } from 'lucide-react';

const reportTypes = [
  { id: 'enrollment', label: 'Enrollment Report', description: 'Total enrollments by program and section' },
  { id: 'students', label: 'Student Report', description: 'Student demographics and status' },
  { id: 'payments', label: 'Payment Report', description: 'Financial collections summary' },
  { id: 'admission', label: 'Admission Statistics', description: 'Application and admission rates' },
];

export default function SystemReports() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string[]>([]);

  const handleGenerate = (id: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setGenerated((prev) => [...prev, id]);
    }, 1500);
  };

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader title="System Reports" description="Generate system-wide analytics and reports" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <StatCard label="Total Enrolled" value="1,842" trend="up" change="This semester" />
        <StatCard label="Revenue Collected" value="₱4.2M" trend="up" change="+8% vs last sem" />
        <StatCard label="Admission Rate" value="78%" trend="neutral" change="2026 intake" />
        <StatCard label="Active Sections" value="124" trend="up" change="12 programs" />
      </div>

      <SystemReportsCharts />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {reportTypes.map((report) => (
          <div key={report.id} className="premium-card p-5 sm:p-6 card-hover">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl shadow-lg">
                <FileBarChart className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100">{report.label}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">{report.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => handleGenerate(report.id)} disabled={generating === report.id}>
                    {generating === report.id ? 'Generating...' : 'Generate'}
                  </Button>
                  {generated.includes(report.id) && (
                    <Button size="sm" variant="secondary"><Download className="w-3 h-3 mr-1" /> Download PDF</Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
