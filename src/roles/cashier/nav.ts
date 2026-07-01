import type { NavItem } from '../../types';

export const cashierNav: NavItem[] = [
  { label: 'Dashboard', path: '/cashier' },
  { label: 'Assess Fees', path: '/cashier/assess-fees' },
  { label: 'Record Payments', path: '/cashier/payments' },
  { label: 'Receipts', path: '/cashier/receipts' },
  { label: 'Balances', path: '/cashier/balances' },
  { label: 'Confirmations', path: '/cashier/confirmations' },
  { label: 'Financial Reports', path: '/cashier/reports' },
  { label: 'Payment History', path: '/cashier/history' },
];

export const ROLE_COLOR = 'bg-green-600';
