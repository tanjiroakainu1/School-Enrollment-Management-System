import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import IconBox from '../../components/ui/IconBox';
import { studentNav, ROLE_COLOR } from './nav';
import { Upload, File } from 'lucide-react';

interface UploadedDoc {
  id: string;
  name: string;
  type: string;
  status: string;
  fileName?: string;
}

const requiredDocs = [
  { type: 'Birth Certificate', id: 'birth' },
  { type: 'Form 137 / Transcript', id: 'form137' },
  { type: 'Good Moral Certificate', id: 'goodmoral' },
  { type: '2x2 ID Photo', id: 'idphoto' },
];

export default function UploadDocuments() {
  const [docs, setDocs] = useState<UploadedDoc[]>([]);

  const handleUpload = (type: string, id: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.png';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      setDocs((prev) => {
        const filtered = prev.filter((d) => d.id !== id);
        return [...filtered, { id, name: type, type, status: 'pending', fileName: file.name }];
      });
    };
    input.click();
  };

  const getStatus = (id: string) => docs.find((d) => d.id === id);

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Upload Documents" description="Submit required admission documents" />

      <div className="space-y-3 max-w-2xl">
        {requiredDocs.map((doc) => {
          const uploaded = getStatus(doc.id);
          return (
            <div key={doc.id} className="list-item-card">
              <div className="flex items-center gap-4 min-w-0">
                <IconBox icon={File} variant="slate" />
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 dark:text-slate-100">{doc.type}</p>
                  {uploaded?.fileName && <p className="text-xs text-gray-500 dark:text-slate-300 mt-0.5 truncate">{uploaded.fileName}</p>}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {uploaded && <StatusBadge status={uploaded.status} />}
                <Button size="sm" variant="secondary" onClick={() => handleUpload(doc.type, doc.id)}>
                  <Upload className="w-3 h-3 mr-1" /> {uploaded ? 'Replace' : 'Upload'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
