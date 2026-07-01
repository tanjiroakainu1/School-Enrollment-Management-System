import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import IconBox from '../../components/ui/IconBox';
import { superAdminNav, ROLE_COLOR } from './nav';
import { Database, Upload } from 'lucide-react';

export default function BackupRestore() {
  const [backing, setBacking] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleBackup = () => {
    setBacking(true);
    setMessage(null);
    setTimeout(() => {
      setBacking(false);
      setMessage({ type: 'success', text: 'Backup created: backup_2026-07-01.zip (24.5 MB)' });
    }, 2000);
  };

  const handleRestore = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.zip,.sql';
    input.onchange = () => {
      setRestoring(true);
      setMessage(null);
      setTimeout(() => {
        setRestoring(false);
        setMessage({ type: 'success', text: 'Database restored successfully from backup file.' });
      }, 2500);
    };
    input.click();
  };

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Backup & Restore" description="Manage system data backups and recovery" badge="System" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div className="premium-card p-6 sm:p-8 card-hover">
          <IconBox icon={Database} variant="purple" size="lg" className="mb-5" />
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-slate-100">Create Backup</h3>
          <p className="text-sm text-gray-500 dark:text-slate-300 mt-2 leading-relaxed">Export all system data including users, enrollments, and payments.</p>
          <p className="text-xs text-gray-400 dark:text-slate-300 mt-3 font-medium">Last backup: June 28, 2026 at 11:00 PM</p>
          <div className="mt-5">
            <Button onClick={handleBackup} disabled={backing}>
              {backing ? 'Creating Backup...' : 'Create Backup Now'}
            </Button>
          </div>
        </div>

        <div className="premium-card p-6 sm:p-8 card-hover">
          <IconBox icon={Upload} variant="orange" size="lg" className="mb-5" />
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-slate-100">Restore Data</h3>
          <p className="text-sm text-gray-500 dark:text-slate-300 mt-2 leading-relaxed">Upload a backup file to restore system data. This action cannot be undone.</p>
          <div className="mt-5">
            <Button variant="danger" onClick={handleRestore} disabled={restoring}>
              {restoring ? 'Restoring...' : 'Upload & Restore'}
            </Button>
          </div>
        </div>
      </div>

      {message && (
        <Alert variant={message.type === 'success' ? 'success' : 'error'} className="mt-6 max-w-4xl">
          {message.text}
        </Alert>
      )}
    </DashboardLayout>
  );
}
