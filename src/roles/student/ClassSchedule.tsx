import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import IconBox from '../../components/ui/IconBox';
import { studentNav, ROLE_COLOR } from './nav';
import { mockSubjects } from '../../data/mockData';
import { Calendar } from 'lucide-react';

export default function ClassSchedule() {
  const enrolled = mockSubjects.filter((s) => ['SUB-001', 'SUB-002', 'SUB-003'].includes(s.id));

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Class Schedule" description="Your class schedule for the current semester" badge="1st Sem 2026" />

      <div className="space-y-3 max-w-2xl">
        {enrolled.map((subject) => (
          <div key={subject.id} className="list-item-card">
            <div className="flex items-start gap-4 min-w-0">
              <IconBox icon={Calendar} variant="blue" />
              <div className="min-w-0">
                <p className="font-bold text-gray-900 dark:text-slate-100">{subject.code} — {subject.name}</p>
                <p className="text-sm text-gray-500 dark:text-slate-300 mt-1">{subject.schedule}</p>
                <p className="text-xs text-gray-400 dark:text-slate-300 mt-1.5 font-medium">Section {subject.section} · {subject.units} units · Room 302</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
