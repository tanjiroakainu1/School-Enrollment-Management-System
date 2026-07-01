import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import { registrarNav, ROLE_COLOR } from './nav';

interface EnrollmentRequest {
  id: string;
  studentName: string;
  program: string;
  yearLevel: string;
  status: string;
}

const initial: EnrollmentRequest[] = [
  { id: 'ENR-REQ-001', studentName: 'Carlos Mendoza', program: 'BS Computer Science', yearLevel: '1st Year', status: 'pending' },
  { id: 'ENR-REQ-002', studentName: 'Lisa Tan', program: 'BS IT', yearLevel: '2nd Year', status: 'pending' },
  { id: 'ENR-REQ-003', studentName: 'Mark Villanueva', program: 'BS Accountancy', yearLevel: '3rd Year', status: 'approved' },
];

export default function ApproveEnrollment() {
  const [requests, setRequests] = useState(initial);

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status: action } : r)));
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Approve Enrollment" description="Review and approve student enrollment requests" />

      <DataTable keyField="id" data={requests} columns={[
        { key: 'id', label: 'Request ID' },
        { key: 'studentName', label: 'Student' },
        { key: 'program', label: 'Program' },
        { key: 'yearLevel', label: 'Year Level' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'actions', label: 'Actions', render: (r) => r.status === 'pending' ? (
          <div className="flex gap-1">
            <Button size="sm" variant="success" onClick={() => handleAction(r.id, 'approved')}>Approve</Button>
            <Button size="sm" variant="danger" onClick={() => handleAction(r.id, 'rejected')}>Reject</Button>
          </div>
        ) : <span className="text-xs text-gray-400 dark:text-slate-300">Processed</span>},
      ]} />
    </DashboardLayout>
  );
}
