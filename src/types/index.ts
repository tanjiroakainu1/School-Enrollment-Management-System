export type UserRole = 'super-admin' | 'registrar' | 'cashier' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface NavItem {
  label: string;
  path: string;
  icon?: string;
}

export interface StatCard {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface Application {
  id: string;
  studentName: string;
  program: string;
  status: 'pending' | 'approved' | 'rejected' | 'under-review';
  submittedAt: string;
}

export interface Payment {
  id: string;
  studentName: string;
  amount: number;
  date: string;
  status: 'paid' | 'partial' | 'pending';
  receiptNo?: string;
}

export interface EnrollmentRecord {
  id: string;
  studentName: string;
  section: string;
  schoolYear: string;
  semester: string;
  status: 'enrolled' | 'pending' | 'dropped';
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  units: number;
  schedule: string;
  section: string;
  capacity: number;
  enrolled: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'enrollment' | 'payment' | 'announcement' | 'schedule';
}
