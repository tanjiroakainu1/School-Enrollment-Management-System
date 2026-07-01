import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import Modal, { useModal } from '../../components/ui/Modal';
import { cashierNav, ROLE_COLOR } from './nav';
import { mockPayments } from '../../data/mockData';
import type { Payment } from '../../types';
import { Plus } from 'lucide-react';

export default function RecordPayments() {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const modal = useModal();
  const [form, setForm] = useState({ studentName: '', amount: '' });

  const handleRecord = () => {
    if (!form.studentName || !form.amount) return;
    const amount = Number(form.amount);
    setPayments([{
      id: `PAY-${Date.now()}`, studentName: form.studentName, amount,
      date: new Date().toISOString().split('T')[0], status: 'paid',
      receiptNo: `OR-2026-${String(payments.length + 1).padStart(3, '0')}`,
    }, ...payments]);
    modal.close();
    setForm({ studentName: '', amount: '' });
  };

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Record Payments" description="Record student tuition and fee payments"
        action={<Button onClick={modal.open}><Plus className="w-4 h-4 mr-1" /> New Payment</Button>} />

      <DataTable keyField="id" data={payments} columns={[
        { key: 'id', label: 'Payment ID' },
        { key: 'studentName', label: 'Student' },
        { key: 'amount', label: 'Amount', render: (p) => `₱${p.amount.toLocaleString()}` },
        { key: 'date', label: 'Date' },
        { key: 'receiptNo', label: 'Receipt No.' },
        { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> },
      ]} />

      <Modal isOpen={modal.isOpen} onClose={modal.close} title="Record Payment">
        <div className="space-y-4">
          <input placeholder="Student Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            className="field-input" />
          <input placeholder="Amount (₱)" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="field-input" />
          <Button onClick={handleRecord}>Record Payment</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
