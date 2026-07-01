import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import IconBox from '../../components/ui/IconBox';
import { studentNav, ROLE_COLOR } from './nav';
import { Download, FileText } from 'lucide-react';

const forms = [
  { id: '1', name: 'Certificate of Registration (COR)', description: 'Official enrollment form for current semester' },
  { id: '2', name: 'Enrollment Application Form', description: 'Completed application form copy' },
  { id: '3', name: 'Assessment Slip', description: 'Fee assessment breakdown' },
  { id: '4', name: 'Student ID Application', description: 'School ID application form' },
];

export default function DownloadForms() {
  const handleDownload = (name: string) => {
    alert(`Downloading: ${name}`);
  };

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Download Forms" description="Download enrollment forms and documents" />

      <div className="space-y-3 max-w-2xl">
        {forms.map((form) => (
          <div key={form.id} className="list-item-card">
            <div className="flex items-center gap-4 min-w-0">
              <IconBox icon={FileText} variant="purple" />
              <div className="min-w-0">
                <p className="font-bold text-gray-900 dark:text-slate-100">{form.name}</p>
                <p className="text-xs text-gray-500 dark:text-slate-300 mt-0.5">{form.description}</p>
              </div>
            </div>
            <Button size="sm" variant="secondary" onClick={() => handleDownload(form.name)}>
              <Download className="w-3 h-3 mr-1" /> Download
            </Button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
