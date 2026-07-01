import {
  UserPlus,
  Upload,
  ClipboardCheck,
  CheckCircle,
  CreditCard,
  GraduationCap,
  Bell,
  Shield,
  ClipboardList,
  Wallet,
} from 'lucide-react';

export interface FlowStep {
  id: number;
  title: string;
  description: string;
  role: string;
  icon: typeof UserPlus;
  color: string;
  lightBg: string;
}

export const ENROLLMENT_FLOW: FlowStep[] = [
  {
    id: 1,
    title: 'Create Account',
    description: 'Students register online and create their applicant profile to begin the enrollment process.',
    role: 'Student',
    icon: UserPlus,
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
  },
  {
    id: 2,
    title: 'Submit Application',
    description: 'Fill out the enrollment form, select a program, and upload required admission documents.',
    role: 'Student',
    icon: Upload,
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
  },
  {
    id: 3,
    title: 'Review Application',
    description: 'The Registrar reviews applications, verifies documents, and approves or requests corrections.',
    role: 'Registrar',
    icon: ClipboardCheck,
    color: 'bg-rose-600',
    lightBg: 'bg-rose-50',
  },
  {
    id: 4,
    title: 'Assign Sections',
    description: 'Approved students are assigned to sections and class schedules are finalized.',
    role: 'Registrar',
    icon: CheckCircle,
    color: 'bg-rose-600',
    lightBg: 'bg-rose-50',
  },
  {
    id: 5,
    title: 'Fee Assessment',
    description: 'The Cashier assesses tuition and miscellaneous fees based on enrolled units and program.',
    role: 'Cashier',
    icon: CreditCard,
    color: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
  },
  {
    id: 6,
    title: 'Payment & Enrollment',
    description: 'Students pay fees, receive official receipts, and are officially enrolled for the semester.',
    role: 'Cashier / Student',
    icon: GraduationCap,
    color: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
  },
  {
    id: 7,
    title: 'Notifications & Forms',
    description: 'Students receive status updates, view schedules, and download enrollment forms.',
    role: 'Student',
    icon: Bell,
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
  },
];

export const SYSTEM_FEATURES = [
  { title: 'Online Enrollment', description: 'Apply and enroll from anywhere, anytime.' },
  { title: 'Document Management', description: 'Upload, verify, and track admission requirements.' },
  { title: 'Payment Processing', description: 'Assess fees, record payments, and generate receipts.' },
  { title: 'Role-Based Access', description: 'Secure dashboards for every user type.' },
  { title: 'Real-Time Status', description: 'Track application and enrollment progress live.' },
  { title: 'Reports & Analytics', description: 'Enrollment, financial, and admission statistics.' },
];

export const ROLE_OVERVIEW = [
  {
    label: 'Super Admin',
    icon: Shield,
    color: 'bg-red-600',
    lightBg: 'bg-red-50',
    lightText: 'text-red-700',
    description: 'Manages users, system settings, school years, and generates system-wide reports.',
  },
  {
    label: 'Registrar',
    icon: ClipboardList,
    color: 'bg-rose-600',
    lightBg: 'bg-rose-50',
    lightText: 'text-rose-700',
    description: 'Handles applications, document verification, section assignment, and enrollment records.',
  },
  {
    label: 'Cashier',
    icon: Wallet,
    color: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
    lightText: 'text-emerald-700',
    description: 'Assesses fees, records payments, issues receipts, and monitors balances.',
  },
  {
    label: 'Student',
    icon: GraduationCap,
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
    lightText: 'text-orange-700',
    description: 'Submits applications, uploads documents, views fees, schedules, and enrollment status.',
  },
];
