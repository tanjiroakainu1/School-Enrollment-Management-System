import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import { cashierNav, ROLE_COLOR } from './nav';

interface Confirmation {
  id: string;
  studentName: string;
  amount: number;
  referenceNo: string;
  date: string;
  confirmed: boolean;
}

const initial: Confirmation[] = [
  { id: '1', studentName: 'Carlos Mendoza', amount: 12500, referenceNo: 'TXN-88421', date: '2026-06-22', confirmed: false },
  { id: '2', studentName: 'Lisa Tan', amount: 36500, referenceNo: 'TXN-88435', date: '2026-06-23', confirmed: false },
  { id: '3', studentName: 'Ana Reyes', amount: 15000, referenceNo: 'TXN-88410', date: '2026-06-20', confirmed: true },
];

export default function PaymentConfirmations() {
  const [confirmations, setConfirmations] = useState(initial);

  const confirm = (id: string) => {
    setConfirmations(confirmations.map((c) => (c.id === id ? { ...c, confirmed: true } : c)));
  };

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Payment Confirmations" description="Process and confirm pending payment transactions" />

      <DataTable keyField="id" data={confirmations} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'amount', label: 'Amount', render: (c) => `₱${c.amount.toLocaleString()}` },
        { key: 'referenceNo', label: 'Reference No.' },
        { key: 'date', label: 'Date' },
        { key: 'confirmed', label: 'Status', render: (c) => (
          <span className={`text-xs font-medium ${c.confirmed ? 'text-green-600' : 'text-orange-600'}`}>
            {c.confirmed ? 'Confirmed' : 'Pending'}
          </span>
        )},
        { key: 'actions', label: 'Actions', render: (c) => !c.confirmed ? (
          <Button size="sm" variant="success" onClick={() => confirm(c.id)}>Confirm</Button>
        ) : <span className="text-xs text-gray-400 dark:text-slate-300">Done</span>},
      ]} />
    </DashboardLayout>
  );
}
