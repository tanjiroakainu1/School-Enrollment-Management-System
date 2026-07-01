import type { NavItem } from '../../types';

export const superAdminNav: NavItem[] = [
  { label: 'Dashboard', path: '/super-admin' },
  { label: 'Users & Roles', path: '/super-admin/users' },
  { label: 'Enrollment Settings', path: '/super-admin/settings' },
  { label: 'School Year', path: '/super-admin/school-year' },
  { label: 'Enrollment Records', path: '/super-admin/enrollments' },
  { label: 'Reports', path: '/super-admin/reports' },
  { label: 'Backup & Restore', path: '/super-admin/backup' },
];

export const ROLE_COLOR = 'bg-red-600';
