import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { studentNav, ROLE_COLOR } from './nav';

const myPayments = [
  { id: 'PAY-001', description: 'Initial Payment', amount: 15000, date: '2026-06-20', receiptNo: 'OR-2026-001', status: 'paid' },
  { id: 'PAY-002', description: '2nd Installment', amount: 10000, date: '2026-06-25', receiptNo: 'OR-2026-015', status: 'paid' },
];

export default function StudentPaymentHistory() {
  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Payment History" description="View your payment records and receipts" />

      <DataTable keyField="id" data={myPayments} columns={[
        { key: 'description', label: 'Description' },
        { key: 'amount', label: 'Amount', render: (p) => `₱${p.amount.toLocaleString()}` },
        { key: 'date', label: 'Date' },
        { key: 'receiptNo', label: 'Receipt No.' },
        { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> },
      ]} />
    </DashboardLayout>
  );
}
