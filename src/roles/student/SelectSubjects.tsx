import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { studentNav, ROLE_COLOR } from './nav';
import { mockSubjects } from '../../data/mockData';
import { Check } from 'lucide-react';

export default function SelectSubjects() {
  const [selected, setSelected] = useState<string[]>(['SUB-001', 'SUB-002']);
  const totalUnits = mockSubjects.filter((s) => selected.includes(s.id)).reduce((sum, s) => sum + s.units, 0);

  const toggle = (id: string) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };

  const handleEnroll = () => alert(`Enrolled in ${selected.length} subjects (${totalUnits} units)`);

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Select Subjects" description="Choose subjects for enrollment"
        action={<Button onClick={handleEnroll} disabled={selected.length === 0}>Enroll Selected ({totalUnits} units)</Button>} />

      <div className="space-y-3">
        {mockSubjects.map((subject) => {
          const isSelected = selected.includes(subject.id);
          const isFull = subject.enrolled >= subject.capacity;
          return (
            <div key={subject.id}
              className={`premium-card p-4 flex items-center justify-between cursor-pointer transition-colors ${
                isSelected ? 'border-orange-400 dark:border-orange-600 bg-orange-50 dark:bg-orange-950/30' : 'border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500'
              }`}
              onClick={() => !isFull && toggle(subject.id)}>
              <div>
                <p className="font-medium text-gray-900 dark:text-slate-100">{subject.code} — {subject.name}</p>
                <p className="text-sm text-gray-500 dark:text-slate-300">{subject.schedule} · {subject.units} units · {subject.enrolled}/{subject.capacity} slots</p>
              </div>
              <div className="flex items-center gap-2">
                {isFull && <span className="text-xs text-red-600 font-medium">Full</span>}
                {isSelected && <Check className="w-5 h-5 text-orange-600" />}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
