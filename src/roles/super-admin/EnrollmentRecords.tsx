import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { superAdminNav, ROLE_COLOR } from './nav';
import { mockEnrollments } from '../../data/mockData';

export default function EnrollmentRecords() {
  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Records" description="View all enrollment records across the system" />

      <DataTable keyField="id" data={mockEnrollments} columns={[
        { key: 'id', label: 'ID' },
        { key: 'studentName', label: 'Student' },
        { key: 'section', label: 'Section' },
        { key: 'schoolYear', label: 'School Year' },
        { key: 'semester', label: 'Semester' },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      ]} />
    </DashboardLayout>
  );
}
