import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import Alert from '../../components/ui/Alert';
import { studentNav, ROLE_COLOR } from './nav';
import { CheckCircle, Clock, FileText, CreditCard } from 'lucide-react';

const steps = [
  { label: 'Application Submitted', status: 'approved', date: '2026-06-10', icon: FileText },
  { label: 'Documents Verified', status: 'approved', date: '2026-06-15', icon: CheckCircle },
  { label: 'Enrollment Approved', status: 'approved', date: '2026-06-20', icon: CheckCircle },
  { label: 'Payment Assessment', status: 'partial', date: '2026-06-22', icon: CreditCard },
  { label: 'Officially Enrolled', status: 'pending', date: '', icon: Clock },
];

export default function EnrollmentStatus() {
  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Status" description="Track your enrollment progress" badge="In Progress" />

      <div className="premium-card p-6 sm:p-8 max-w-2xl glow-blue">
        <Alert variant="success" className="mb-6">
          <p><strong>Current Status:</strong> Enrolled — Pending Full Payment</p>
          <p className="text-xs mt-1 opacity-90">School Year 2026-2027 · 1st Semester · Section CS-1A</p>
        </Alert>

        <div className="space-y-1">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-start gap-4 group">
              <div className="flex flex-col items-center">
                <div className={`p-2.5 rounded-xl shadow-sm ring-2 ring-white dark:ring-slate-800 ${
                  step.status === 'approved' ? 'bg-emerald-100 dark:bg-emerald-950/50' :
                  step.status === 'partial' ? 'bg-orange-100 dark:bg-orange-950/50' :
                  'bg-slate-100 dark:bg-slate-800'
                }`}>
                  <step.icon className={`w-4 h-4 ${
                    step.status === 'approved' ? 'text-emerald-600 dark:text-emerald-400' :
                    step.status === 'partial' ? 'text-orange-600 dark:text-orange-400' :
                    'text-slate-400'
                  }`} />
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-0.5 flex-1 min-h-[2rem] my-1 rounded-full ${
                    step.status === 'approved' ? 'bg-emerald-200 dark:bg-emerald-800' : 'bg-slate-200 dark:bg-slate-700'
                  }`} />
                )}
              </div>
              <div className="flex-1 pb-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-gray-900 dark:text-slate-100">{step.label}</p>
                  <StatusBadge status={step.status} />
                </div>
                {step.date && <p className="text-xs text-gray-500 dark:text-slate-300 mt-1.5 font-medium">{step.date}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
