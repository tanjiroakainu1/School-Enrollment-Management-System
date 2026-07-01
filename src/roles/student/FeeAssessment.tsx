import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import { studentNav, ROLE_COLOR } from './nav';
import { Wallet } from 'lucide-react';

const fees = [
  { item: 'Tuition Fee (9 units)', amount: 31500 },
  { item: 'Miscellaneous Fee', amount: 5000 },
  { item: 'Laboratory Fee', amount: 2500 },
  { item: 'Library Fee', amount: 1000 },
];

export default function FeeAssessment() {
  const total = fees.reduce((sum, f) => sum + f.amount, 0);
  const paid = 25000;
  const balance = total - paid;
  const paidPercent = Math.round((paid / total) * 100);

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Fee Assessment" description="View your tuition and fee assessment" badge="1st Sem 2026" />

      <div className="premium-card p-6 sm:p-8 max-w-lg glow-blue">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-extrabold text-gray-900 dark:text-slate-100">Assessment Breakdown</h3>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
            <span>Payment Progress</span>
            <span>{paidPercent}% paid</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700" style={{ width: `${paidPercent}%` }} />
          </div>
        </div>

        <div className="space-y-3">
          {fees.map((fee) => (
            <div key={fee.item} className="flex justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-700/50 last:border-0">
              <span className="text-gray-600 dark:text-slate-300">{fee.item}</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">₱{fee.amount.toLocaleString()}</span>
            </div>
          ))}
          <div className="border-t-2 border-slate-200 dark:border-slate-600 pt-4 flex justify-between font-extrabold text-base">
            <span className="text-slate-900 dark:text-slate-100">Total Assessment</span>
            <span>₱{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
            <span>Amount Paid</span>
            <span>₱{paid.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm font-extrabold text-rose-600 dark:text-rose-400">
            <span>Balance Due</span>
            <span>₱{balance.toLocaleString()}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 dark:text-slate-300 mt-5 font-medium px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
          Payment due date: <strong className="text-slate-600 dark:text-slate-300">July 15, 2026</strong>
        </p>
      </div>
    </DashboardLayout>
  );
}
