import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import Modal, { useModal } from '../../components/ui/Modal';
import { registrarNav, ROLE_COLOR } from './nav';

interface StudentSection {
  id: string;
  studentName: string;
  program: string;
  section: string;
}

const sections = ['CS-1A', 'CS-1B', 'IT-2A', 'IT-2B', 'ACC-1A', 'EDU-1A'];
const initial: StudentSection[] = [
  { id: '1', studentName: 'Carlos Mendoza', program: 'BS CS', section: 'Unassigned' },
  { id: '2', studentName: 'Lisa Tan', program: 'BS IT', section: 'IT-2A' },
  { id: '3', studentName: 'Mark Villanueva', program: 'BS ACC', section: 'Unassigned' },
];

export default function SectionAssignment() {
  const [students, setStudents] = useState(initial);
  const modal = useModal();
  const [selected, setSelected] = useState<StudentSection | null>(null);
  const [chosenSection, setChosenSection] = useState('');

  const openAssign = (student: StudentSection) => {
    setSelected(student);
    setChosenSection(student.section === 'Unassigned' ? sections[0] : student.section);
    modal.open();
  };

  const handleAssign = () => {
    if (!selected) return;
    setStudents(students.map((s) => (s.id === selected.id ? { ...s, section: chosenSection } : s)));
    modal.close();
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Section Assignment" description="Assign students to class sections" />

      <DataTable keyField="id" data={students} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'program', label: 'Program' },
        { key: 'section', label: 'Section', render: (s) => (
          <span className={s.section === 'Unassigned' ? 'text-orange-600 font-medium' : ''}>{s.section}</span>
        )},
        { key: 'actions', label: 'Actions', render: (s) => (
          <Button size="sm" variant="secondary" onClick={() => openAssign(s)}>Assign Section</Button>
        )},
      ]} />

      <Modal isOpen={modal.isOpen} onClose={modal.close} title={`Assign Section — ${selected?.studentName}`}>
        <div className="space-y-4">
          <select value={chosenSection} onChange={(e) => setChosenSection(e.target.value)}
            className="field-input">
            {sections.map((s) => <option key={s}>{s}</option>)}
          </select>
          <Button onClick={handleAssign}>Confirm Assignment</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
