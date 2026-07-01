import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { cashierNav, ROLE_COLOR } from './nav';
import { mockPayments } from '../../data/mockData';

export default function PaymentHistory() {
  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Payment History" description="View complete student payment history" />

      <DataTable keyField="id" data={mockPayments} columns={[
        { key: 'id', label: 'Payment ID' },
        { key: 'studentName', label: 'Student' },
        { key: 'amount', label: 'Amount', render: (p) => `₱${p.amount.toLocaleString()}` },
        { key: 'date', label: 'Date' },
        { key: 'receiptNo', label: 'Receipt No.' },
        { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> },
      ]} />
    </DashboardLayout>
  );
}
