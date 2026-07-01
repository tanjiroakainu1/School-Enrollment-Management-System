import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';
import { cashierNav, ROLE_COLOR } from './nav';

interface FeeAssessment {
  id: string;
  studentName: string;
  tuition: number;
  misc: number;
  total: number;
}

const initial: FeeAssessment[] = [
  { id: '1', studentName: 'Ana Reyes', tuition: 35000, misc: 5000, total: 40000 },
  { id: '2', studentName: 'Carlos Mendoza', tuition: 35000, misc: 5000, total: 40000 },
  { id: '3', studentName: 'Lisa Tan', tuition: 32000, misc: 4500, total: 36500 },
];

export default function AssessFees() {
  const [assessments, setAssessments] = useState(initial);
  const [selected, setSelected] = useState('');
  const [tuition, setTuition] = useState('35000');
  const [misc, setMisc] = useState('5000');

  const handleAssess = () => {
    if (!selected) return;
    const t = Number(tuition);
    const m = Number(misc);
    const existing = assessments.find((a) => a.studentName === selected);
    if (existing) {
      setAssessments(assessments.map((a) => a.studentName === selected ? { ...a, tuition: t, misc: m, total: t + m } : a));
    } else {
      setAssessments([...assessments, { id: String(Date.now()), studentName: selected, tuition: t, misc: m, total: t + m }]);
    }
  };

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Assess Tuition & Fees" description="Calculate and assess student fees" />

      <div className="premium-card p-6 max-w-lg mb-6 space-y-4">
        <input placeholder="Student Name" value={selected} onChange={(e) => setSelected(e.target.value)}
          className="field-input" list="students" />
        <datalist id="students">
          <option value="Ana Reyes" /><option value="Carlos Mendoza" /><option value="Lisa Tan" />
        </datalist>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 dark:text-slate-300 font-semibold">Tuition (₱)</label>
            <input type="number" value={tuition} onChange={(e) => setTuition(e.target.value)}
              className="field-input mt-1" />
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-slate-300 font-semibold">Miscellaneous (₱)</label>
            <input type="number" value={misc} onChange={(e) => setMisc(e.target.value)}
              className="field-input mt-1" />
          </div>
        </div>
        <p className="text-sm font-medium">Total: ₱{(Number(tuition) + Number(misc)).toLocaleString()}</p>
        <Button onClick={handleAssess}>Save Assessment</Button>
      </div>

      <DataTable keyField="id" data={assessments} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'tuition', label: 'Tuition', render: (a) => `₱${a.tuition.toLocaleString()}` },
        { key: 'misc', label: 'Misc', render: (a) => `₱${a.misc.toLocaleString()}` },
        { key: 'total', label: 'Total', render: (a) => `₱${a.total.toLocaleString()}` },
      ]} />
    </DashboardLayout>
  );
}
