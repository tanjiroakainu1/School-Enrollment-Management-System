import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import DeveloperCredit from '../../components/ui/DeveloperCredit';
import { cashierNav, ROLE_COLOR } from './nav';
import { Printer, Download } from 'lucide-react';

export default function GenerateReceipts() {
  const [form, setForm] = useState({ studentName: '', amount: '', orNumber: `OR-2026-${String(Math.floor(Math.random() * 900) + 100)}` });
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    if (!form.studentName || !form.amount) return;
    setGenerated(true);
  };

  return (
    <DashboardLayout navItems={cashierNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Generate Official Receipts" description="Create and print official receipts for payments" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-card p-6 space-y-4">
          <input placeholder="Student Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            className="field-input" />
          <input placeholder="Amount (₱)" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="field-input" />
          <input placeholder="OR Number" value={form.orNumber} onChange={(e) => setForm({ ...form, orNumber: e.target.value })}
            className="field-input" />
          <Button onClick={handleGenerate}>Generate Receipt</Button>
        </div>

        {generated && (
          <div className="premium-card p-6 border-2 border-dashed border-gray-300 dark:border-slate-600">
            <div className="text-center border-b border-gray-200 dark:border-slate-600 pb-4 mb-4">
              <h3 className="font-bold text-gray-900 dark:text-slate-100">OFFICIAL RECEIPT</h3>
              <p className="text-xs text-gray-500 dark:text-slate-300">School Enrollment Management System</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <div className="flex justify-between"><span className="text-gray-500 dark:text-slate-400">OR No.</span><span className="font-medium">{form.orNumber}</span></div>
              <div className="flex justify-between"><span className="text-gray-500 dark:text-slate-400">Date</span><span>{new Date().toLocaleDateString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500 dark:text-slate-400">Received from</span><span className="font-medium">{form.studentName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500 dark:text-slate-400">Amount</span><span className="font-bold text-lg text-slate-900 dark:text-slate-100">₱{Number(form.amount).toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500 dark:text-slate-400">Payment for</span><span>Tuition & Miscellaneous Fees</span></div>
            </div>
            <div className="flex gap-2 mt-6">
              <Button size="sm" variant="secondary"><Printer className="w-4 h-4 mr-1" /> Print</Button>
              <Button size="sm" variant="secondary"><Download className="w-4 h-4 mr-1" /> Download</Button>
            </div>
            <div className="mt-6 pt-4 border-t border-dashed border-gray-200 flex justify-center">
              <DeveloperCredit variant="inline" />
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
