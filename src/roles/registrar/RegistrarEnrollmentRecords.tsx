import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { registrarNav, ROLE_COLOR } from './nav';
import { mockEnrollments } from '../../data/mockData';
import type { EnrollmentRecord } from '../../types';

export default function RegistrarEnrollmentRecords() {
  const [records, setRecords] = useState<EnrollmentRecord[]>(mockEnrollments);

  const updateStatus = (id: string, status: EnrollmentRecord['status']) => {
    setRecords(records.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Records" description="Update and manage student enrollment records" />

      <DataTable keyField="id" data={records} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'section', label: 'Section' },
        { key: 'schoolYear', label: 'School Year' },
        { key: 'semester', label: 'Semester' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'actions', label: 'Actions', render: (r) => (
          <select value={r.status} onChange={(e) => updateStatus(r.id, e.target.value as EnrollmentRecord['status'])}
            className="field-select text-xs py-1.5">
            <option value="enrolled">Enrolled</option>
            <option value="pending">Pending</option>
            <option value="dropped">Dropped</option>
          </select>
        )},
      ]} />
    </DashboardLayout>
  );
}
