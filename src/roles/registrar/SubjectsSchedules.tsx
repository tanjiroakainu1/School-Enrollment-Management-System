import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import Modal, { useModal } from '../../components/ui/Modal';
import { registrarNav, ROLE_COLOR } from './nav';
import { mockSubjects } from '../../data/mockData';
import type { Subject } from '../../types';
import { Plus } from 'lucide-react';

export default function SubjectsSchedules() {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const modal = useModal();
  const [form, setForm] = useState({ code: '', name: '', units: '3', schedule: '', section: '', capacity: '40' });

  const handleAdd = () => {
    if (!form.code || !form.name) return;
    setSubjects([...subjects, {
      id: String(Date.now()), code: form.code, name: form.name,
      units: Number(form.units), schedule: form.schedule, section: form.section,
      capacity: Number(form.capacity), enrolled: 0,
    }]);
    modal.close();
    setForm({ code: '', name: '', units: '3', schedule: '', section: '', capacity: '40' });
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Subjects & Class Schedules" description="Manage subjects and class schedules"
        action={<Button onClick={modal.open}><Plus className="w-4 h-4 mr-1" /> Add Subject</Button>} />

      <DataTable keyField="id" data={subjects} columns={[
        { key: 'code', label: 'Code' },
        { key: 'name', label: 'Subject' },
        { key: 'units', label: 'Units' },
        { key: 'schedule', label: 'Schedule' },
        { key: 'section', label: 'Section' },
        { key: 'capacity', label: 'Capacity', render: (s) => `${s.enrolled}/${s.capacity}` },
      ]} />

      <Modal isOpen={modal.isOpen} onClose={modal.close} title="Add Subject">
        <div className="space-y-3">
          <input placeholder="Subject Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="field-input" />
          <input placeholder="Subject Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="field-input" />
          <input placeholder="Schedule" value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })}
            className="field-input" />
          <input placeholder="Section" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}
            className="field-input" />
          <Button onClick={handleAdd}>Add Subject</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
