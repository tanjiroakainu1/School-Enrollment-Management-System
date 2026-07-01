import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { cashierNav, ROLE_COLOR } from './nav';

const balances = [
  { id: '1', studentName: 'Ana Reyes', totalDue: 40000, amountPaid: 25000, balance: 15000, status: 'partial' },
  { id: '2', studentName: 'Carlos Mendoza', totalDue: 40000, amountPaid: 12500, balance: 27500, status: 'partial' },
  { id: '3', studentName: 'Lisa Tan', totalDue: 36500, amountPaid: 0, balance: 36500, status: 'pending' },
  { id: '4', studentName: 'Mark Villanueva', totalDue: 40000, amountPaid: 40000, balance: 0, status: 'paid' },
];

export default function PaymentBalances() {
  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Payment Balances" description="Monitor student payment balances and outstanding amounts" />

      <DataTable keyField="id" data={balances} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'totalDue', label: 'Total Due', render: (b) => `₱${b.totalDue.toLocaleString()}` },
        { key: 'amountPaid', label: 'Paid', render: (b) => `₱${b.amountPaid.toLocaleString()}` },
        { key: 'balance', label: 'Balance', render: (b) => (
          <span className={b.balance > 0 ? 'text-red-600 font-medium' : 'text-green-600'}>₱{b.balance.toLocaleString()}</span>
        )},
        { key: 'status', label: 'Status', render: (b) => <StatusBadge status={b.status} /> },
      ]} />
    </DashboardLayout>
  );
}
