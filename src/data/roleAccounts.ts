import type { UserRole } from '../types';

export interface RoleAccount {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  label: string;
  description: string;
  color: string;
  lightBg: string;
  lightText: string;
  ring: string;
  dashboardPath: string;
}

export const ROLE_ACCOUNTS: RoleAccount[] = [
  {
    role: 'super-admin',
    name: 'Admin User',
    email: 'admin@school.edu',
    password: 'admin123',
    label: 'Super Admin',
    description: 'Full system access & configuration',
    color: 'bg-red-600',
    lightBg: 'bg-red-50',
    lightText: 'text-red-700',
    ring: 'ring-red-500',
    dashboardPath: '/super-admin',
  },
  {
    role: 'registrar',
    name: 'Maria Santos',
    email: 'registrar@school.edu',
    password: 'registrar123',
    label: 'Registrar',
    description: 'Enrollment & academic records',
    color: 'bg-rose-600',
    lightBg: 'bg-rose-50',
    lightText: 'text-rose-700',
    ring: 'ring-rose-500',
    dashboardPath: '/registrar',
  },
  {
    role: 'cashier',
    name: 'Juan Dela Cruz',
    email: 'cashier@school.edu',
    password: 'cashier123',
    label: 'Cashier',
    description: 'Finance & payment processing',
    color: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
    lightText: 'text-emerald-700',
    ring: 'ring-emerald-500',
    dashboardPath: '/cashier',
  },
  {
    role: 'student',
    name: 'Ana Reyes',
    email: 'student@school.edu',
    password: 'student123',
    label: 'Student',
    description: 'Applicant & enrollment portal',
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
    lightText: 'text-orange-700',
    ring: 'ring-orange-500',
    dashboardPath: '/student',
  },
];

export function getRoleAccount(role: UserRole): RoleAccount {
  return ROLE_ACCOUNTS.find((a) => a.role === role)!;
}

export function findAccountByCredentials(
  email: string,
  password: string,
  role: UserRole
): RoleAccount | undefined {
  return ROLE_ACCOUNTS.find(
    (a) => a.email === email && a.password === password && a.role === role
  );
}
