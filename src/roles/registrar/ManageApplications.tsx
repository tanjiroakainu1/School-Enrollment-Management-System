import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import { registrarNav, ROLE_COLOR } from './nav';
import { mockApplications } from '../../data/mockData';
import type { Application } from '../../types';

export default function ManageApplications() {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? applications : applications.filter((a) => a.status === filter);

  const updateStatus = (id: string, status: Application['status']) => {
    setApplications(applications.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  return (
    <DashboardLayout navItems={registrarNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Manage Applications" description="Review and process student enrollment applications" />

      <div className="flex gap-2 mb-4 flex-wrap">
        {['all', 'pending', 'under-review', 'approved', 'rejected'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full capitalize ${filter === f ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            {f === 'all' ? 'All' : f.replace('-', ' ')}
          </button>
        ))}
      </div>

      <DataTable keyField="id" data={filtered} columns={[
        { key: 'id', label: 'App ID' },
        { key: 'studentName', label: 'Student' },
        { key: 'program', label: 'Program' },
        { key: 'submittedAt', label: 'Submitted' },
        { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
        { key: 'actions', label: 'Actions', render: (a) => (
          <div className="flex gap-1">
            {a.status === 'pending' && <Button size="sm" variant="secondary" onClick={() => updateStatus(a.id, 'under-review')}>Review</Button>}
            {a.status === 'under-review' && (
              <>
                <Button size="sm" variant="success" onClick={() => updateStatus(a.id, 'approved')}>Approve</Button>
                <Button size="sm" variant="danger" onClick={() => updateStatus(a.id, 'rejected')}>Reject</Button>
              </>
            )}
          </div>
        )},
      ]} />
    </DashboardLayout>
  );
}
