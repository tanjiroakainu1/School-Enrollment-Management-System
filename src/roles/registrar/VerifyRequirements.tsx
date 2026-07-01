import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { registrarNav, ROLE_COLOR } from './nav';
import { Check, X, Eye } from 'lucide-react';

interface Document {
  id: string;
  studentName: string;
  documentType: string;
  uploadedAt: string;
  status: string;
}

const initial: Document[] = [
  { id: 'DOC-001', studentName: 'Carlos Mendoza', documentType: 'Birth Certificate', uploadedAt: '2026-06-15', status: 'pending' },
  { id: 'DOC-002', studentName: 'Lisa Tan', documentType: 'Form 137', uploadedAt: '2026-06-18', status: 'pending' },
  { id: 'DOC-003', studentName: 'Mark Villanueva', documentType: 'Good Moral Certificate', uploadedAt: '2026-06-10', status: 'approved' },
  { id: 'DOC-004', studentName: 'Grace Lim', documentType: 'ID Photo', uploadedAt: '2026-06-05', status: 'rejected' },
];

export default function VerifyRequirements() {
  const [documents, setDocuments] = useState(initial);

  const verify = (id: string, status: 'approved' | 'rejected') => {
    setDocuments(documents.map((d) => (d.id === id ? { ...d, status } : d)));
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Verify Requirements" description="Review and verify submitted admission documents" />

      <DataTable keyField="id" data={documents} columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'documentType', label: 'Document' },
        { key: 'uploadedAt', label: 'Uploaded' },
        { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        { key: 'actions', label: 'Actions', render: (d) => (
          <div className="flex gap-1">
            <button className="p-1 text-gray-600 hover:bg-gray-100 rounded" title="View"><Eye className="w-4 h-4" /></button>
            {d.status === 'pending' && (
              <>
                <button onClick={() => verify(d.id, 'approved')} className="p-1 text-green-600 hover:bg-green-50 rounded" title="Approve"><Check className="w-4 h-4" /></button>
                <button onClick={() => verify(d.id, 'rejected')} className="p-1 text-red-600 hover:bg-red-50 rounded" title="Reject"><X className="w-4 h-4" /></button>
              </>
            )}
          </div>
        )},
      ]} />
    </DashboardLayout>
  );
}
