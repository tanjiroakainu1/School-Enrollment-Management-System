import type { Application, EnrollmentRecord, Payment, Subject, Notification } from '../types';

export const mockApplications: Application[] = [
  { id: 'APP-001', studentName: 'Carlos Mendoza', program: 'BS Computer Science', status: 'pending', submittedAt: '2026-06-15' },
  { id: 'APP-002', studentName: 'Lisa Tan', program: 'BS Information Technology', status: 'under-review', submittedAt: '2026-06-18' },
  { id: 'APP-003', studentName: 'Mark Villanueva', program: 'BS Accountancy', status: 'approved', submittedAt: '2026-06-10' },
  { id: 'APP-004', studentName: 'Grace Lim', program: 'BS Education', status: 'rejected', submittedAt: '2026-06-05' },
];

export const mockEnrollments: EnrollmentRecord[] = [
  { id: 'ENR-001', studentName: 'Ana Reyes', section: 'CS-1A', schoolYear: '2026-2027', semester: '1st Semester', status: 'enrolled' },
  { id: 'ENR-002', studentName: 'Carlos Mendoza', section: 'IT-2B', schoolYear: '2026-2027', semester: '1st Semester', status: 'pending' },
  { id: 'ENR-003', studentName: 'Lisa Tan', section: 'ACC-1A', schoolYear: '2026-2027', semester: '1st Semester', status: 'enrolled' },
];

export const mockPayments: Payment[] = [
  { id: 'PAY-001', studentName: 'Ana Reyes', amount: 25000, date: '2026-06-20', status: 'paid', receiptNo: 'OR-2026-001' },
  { id: 'PAY-002', studentName: 'Carlos Mendoza', amount: 12500, date: '2026-06-22', status: 'partial', receiptNo: 'OR-2026-002' },
  { id: 'PAY-003', studentName: 'Lisa Tan', amount: 0, date: '2026-06-25', status: 'pending' },
];

export const mockSubjects: Subject[] = [
  { id: 'SUB-001', code: 'CS101', name: 'Introduction to Programming', units: 3, schedule: 'MWF 8:00-9:00 AM', section: 'CS-1A', capacity: 40, enrolled: 35 },
  { id: 'SUB-002', code: 'CS102', name: 'Data Structures', units: 3, schedule: 'TTH 10:00-11:30 AM', section: 'CS-1A', capacity: 40, enrolled: 38 },
  { id: 'SUB-003', code: 'MATH101', name: 'College Algebra', units: 3, schedule: 'MWF 1:00-2:00 PM', section: 'CS-1A', capacity: 50, enrolled: 42 },
];

export const mockNotifications: Notification[] = [
  { id: 'N-001', title: 'Enrollment Approved', message: 'Your enrollment for 1st Semester 2026-2027 has been approved.', date: '2026-06-20', read: false, type: 'enrollment' },
  { id: 'N-002', title: 'Payment Reminder', message: 'Balance of ₱12,500 is due on July 15, 2026.', date: '2026-06-22', read: false, type: 'payment' },
  { id: 'N-003', title: 'Schedule Update', message: 'CS102 class moved to Room 302.', date: '2026-06-24', read: true, type: 'schedule' },
];
