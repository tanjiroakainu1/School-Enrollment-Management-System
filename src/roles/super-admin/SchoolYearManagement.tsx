import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import Modal, { useModal } from '../../components/ui/Modal';
import { superAdminNav, ROLE_COLOR } from './nav';
import { Plus } from 'lucide-react';

interface SchoolYear {
  id: string;
  year: string;
  semester: string;
  startDate: string;
  endDate: string;
  status: string;
}

const initial: SchoolYear[] = [
  { id: '1', year: '2026-2027', semester: '1st Semester', startDate: '2026-08-01', endDate: '2026-12-15', status: 'active' },
  { id: '2', year: '2026-2027', semester: '2nd Semester', startDate: '2027-01-15', endDate: '2027-05-30', status: 'inactive' },
  { id: '3', year: '2025-2026', semester: '2nd Semester', startDate: '2026-01-15', endDate: '2026-05-30', status: 'inactive' },
];

export default function SchoolYearManagement() {
  const [records, setRecords] = useState(initial);
  const modal = useModal();
  const [form, setForm] = useState({ year: '', semester: '1st Semester', startDate: '', endDate: '' });

  const handleAdd = () => {
    if (!form.year || !form.startDate) return;
    setRecords([...records, { id: String(Date.now()), ...form, status: 'inactive' }]);
    modal.close();
    setForm({ year: '', semester: '1st Semester', startDate: '', endDate: '' });
  };

  const setActive = (id: string) => {
    setRecords(records.map((r) => ({ ...r, status: r.id === id ? 'active' : 'inactive' })));
  };

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader title="School Year & Semesters" description="Manage academic calendar periods"
        action={<Button onClick={modal.open}><Plus className="w-4 h-4 mr-1" /> Add Period</Button>} />

      <DataTable keyField="id" data={records} columns={[
        { key: 'year', label: 'School Year' },
        { key: 'semester', label: 'Semester' },
        { key: 'startDate', label: 'Start Date' },
        { key: 'endDate', label: 'End Date' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'actions', label: 'Actions', render: (r) => (
          r.status !== 'active' ? <Button size="sm" onClick={() => setActive(r.id)}>Set Active</Button> : <span className="text-xs text-green-600 font-medium">Current</span>
        )},
      ]} />

      <Modal isOpen={modal.isOpen} onClose={modal.close} title="Add School Year / Semester">
        <div className="space-y-4">
          <input placeholder="School Year (e.g. 2027-2028)" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}
            className="field-input" />
          <select value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })}
            className="field-input">
            <option>1st Semester</option><option>2nd Semester</option><option>Summer</option>
          </select>
          <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="field-input" />
          <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className="field-input" />
          <Button onClick={handleAdd}>Add Period</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
