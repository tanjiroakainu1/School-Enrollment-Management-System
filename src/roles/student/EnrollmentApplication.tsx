import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { studentNav, ROLE_COLOR } from './nav';
import { CheckCircle } from 'lucide-react';

export default function EnrollmentApplication() {
  const [form, setForm] = useState({
    program: '', yearLevel: '1st Year', previousSchool: '', address: '', contact: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.program) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
        <div className="flex flex-col items-center justify-center py-16 animate-fade-in-up">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-500/30 mb-6 ring-4 ring-emerald-100 dark:ring-emerald-900/50">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-slate-100">Application Submitted!</h2>
          <p className="text-gray-500 dark:text-slate-300 mt-2 text-center max-w-md">Your enrollment application has been received. Application ID: <strong className="text-red-600 dark:text-red-400">APP-{Date.now().toString().slice(-6)}</strong></p>
          <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>Submit Another</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Application" description="Submit your enrollment application for the current semester" />

      <form onSubmit={handleSubmit} className="premium-card p-6 sm:p-8 max-w-2xl space-y-5 glow-blue">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Program</label>
          <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })}
            className="field-input" required>
            <option value="">Select Program</option>
            <option>BS Computer Science</option>
            <option>BS Information Technology</option>
            <option>BS Accountancy</option>
            <option>BS Education</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Year Level</label>
          <select value={form.yearLevel} onChange={(e) => setForm({ ...form, yearLevel: e.target.value })}
            className="field-input">
            <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Previous School</label>
          <input value={form.previousSchool} onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
            className="field-input" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Address</label>
          <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="field-textarea" rows={2} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Contact Number</label>
          <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className="field-input" />
        </div>
        <Button type="submit">Submit Application</Button>
      </form>
    </DashboardLayout>
  );
}
