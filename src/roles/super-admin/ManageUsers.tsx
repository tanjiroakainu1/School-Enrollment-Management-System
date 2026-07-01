import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import Modal, { useModal } from '../../components/ui/Modal';
import { UserManagementCharts } from '../../components/charts/Charts';
import { inputClass, selectClass } from '../../components/ui/Input';
import { superAdminNav, ROLE_COLOR } from './nav';
import { Plus, Pencil, Trash2 } from 'lucide-react';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

const initialUsers: SystemUser[] = [
  { id: '1', name: 'Admin User', email: 'admin@school.edu', role: 'Super Admin', status: 'active' },
  { id: '2', name: 'Maria Santos', email: 'registrar@school.edu', role: 'Registrar', status: 'active' },
  { id: '3', name: 'Juan Dela Cruz', email: 'cashier@school.edu', role: 'Cashier', status: 'active' },
  { id: '4', name: 'Ana Reyes', email: 'student@school.edu', role: 'Student', status: 'active' },
];

export default function ManageUsers() {
  const [users, setUsers] = useState(initialUsers);
  const addModal = useModal();
  const [form, setForm] = useState({ name: '', email: '', role: 'Student' });

  const handleAdd = () => {
    if (!form.name || !form.email) return;
    setUsers([...users, { id: String(Date.now()), ...form, status: 'active' }]);
    setForm({ name: '', email: '', role: 'Student' });
    addModal.close();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this user?')) setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <DashboardLayout navItems={superAdminNav} roleColor={ROLE_COLOR}>
      <PageHeader
        title="Manage Users & Roles"
        description="Create, edit, and assign roles to system users"
        action={
          <Button onClick={addModal.open}>
            <Plus className="w-4 h-4 mr-1" /> Add User
          </Button>
        }
      />

      <UserManagementCharts />

      <DataTable
        keyField="id"
        data={users}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role' },
          { key: 'status', label: 'Status', render: (u) => <StatusBadge status={u.status} /> },
          {
            key: 'actions',
            label: 'Actions',
            render: (u) => (
              <div className="flex gap-2">
                <button className="action-btn action-btn-blue"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(u.id)} className="action-btn action-btn-red"><Trash2 className="w-4 h-4" /></button>
              </div>
            ),
          },
        ]}
      />

      <Modal isOpen={addModal.isOpen} onClose={addModal.close} title="Add New User">
        <div className="space-y-4">
          <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
          <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={selectClass}>
            <option>Super Admin</option>
            <option>Registrar</option>
            <option>Cashier</option>
            <option>Student</option>
          </select>
          <Button onClick={handleAdd}>Save User</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
