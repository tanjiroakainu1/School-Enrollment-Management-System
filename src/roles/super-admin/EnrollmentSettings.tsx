import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { inputClass, FormCard } from '../../components/ui/Input';
import { superAdminNav, ROLE_COLOR } from './nav';

export default function EnrollmentSettings() {
  const [settings, setSettings] = useState({
    maxUnits: '24',
    enrollmentOpen: true,
    requireDocuments: true,
    allowLateEnrollment: false,
    applicationDeadline: '2026-08-15',
    lateFee: '500',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Enrollment Settings" description="Configure enrollment policies and requirements" />

      <FormCard className="max-w-2xl space-y-5">
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Maximum Units per Semester</label>
          <input type="number" value={settings.maxUnits} onChange={(e) => setSettings({ ...settings, maxUnits: e.target.value })}
            className={inputClass} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Application Deadline</label>
          <input type="date" value={settings.applicationDeadline} onChange={(e) => setSettings({ ...settings, applicationDeadline: e.target.value })}
            className={inputClass} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Late Enrollment Fee (₱)</label>
          <input type="number" value={settings.lateFee} onChange={(e) => setSettings({ ...settings, lateFee: e.target.value })}
            className={inputClass} />
        </div>

        {[
          { key: 'enrollmentOpen' as const, label: 'Enrollment Period Open' },
          { key: 'requireDocuments' as const, label: 'Require Document Upload' },
          { key: 'allowLateEnrollment' as const, label: 'Allow Late Enrollment' },
        ].map((toggle) => (
          <label key={toggle.key} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl cursor-pointer">
            <span className="text-sm font-medium text-gray-700 dark:text-slate-300">{toggle.label}</span>
            <input type="checkbox" checked={settings[toggle.key]} onChange={(e) => setSettings({ ...settings, [toggle.key]: e.target.checked })}
              className="w-5 h-5 text-red-600 rounded" />
          </label>
        ))}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <Button onClick={handleSave}>Save Settings</Button>
          {saved && <span className="text-sm text-green-600">Settings saved successfully!</span>}
        </div>
      </FormCard>
    </DashboardLayout>
  );
}
