/* ─── Enrollment & System ─── */
export const monthlyEnrollments = [
  { month: 'Jan', enrolled: 420, applications: 580, revenue: 1.2 },
  { month: 'Feb', enrolled: 380, applications: 510, revenue: 1.1 },
  { month: 'Mar', enrolled: 510, applications: 720, revenue: 1.5 },
  { month: 'Apr', enrolled: 620, applications: 890, revenue: 1.8 },
  { month: 'May', enrolled: 890, applications: 1100, revenue: 2.2 },
  { month: 'Jun', enrolled: 1240, applications: 1450, revenue: 3.1 },
  { month: 'Jul', enrolled: 1842, applications: 2100, revenue: 4.2 },
];

export const enrollmentByProgram = [
  { program: 'BS CS', enrolled: 412, capacity: 480, fill: 86 },
  { program: 'BS IT', enrolled: 385, capacity: 420, fill: 92 },
  { program: 'BS ACC', enrolled: 298, capacity: 360, fill: 83 },
  { program: 'BS EDU', enrolled: 276, capacity: 300, fill: 92 },
  { program: 'BS ENG', enrolled: 245, capacity: 320, fill: 77 },
  { program: 'BS NUR', enrolled: 226, capacity: 280, fill: 81 },
];

export const applicationStatus = [
  { name: 'Approved', value: 1240, color: '#10b981' },
  { name: 'Pending', value: 342, color: '#f59e0b' },
  { name: 'Under Review', value: 186, color: '#dc2626' },
  { name: 'Rejected', value: 98, color: '#ef4444' },
];

export const usersByRole = [
  { role: 'Students', count: 1842, color: '#f97316' },
  { role: 'Registrar', count: 12, color: '#e11d48' },
  { role: 'Cashier', count: 8, color: '#059669' },
  { role: 'Super Admin', count: 4, color: '#dc2626' },
  { role: 'Faculty', count: 86, color: '#10b981' },
];

export const userGrowth = [
  { month: 'Jan', users: 180 },
  { month: 'Feb', users: 195 },
  { month: 'Mar', users: 210 },
  { month: 'Apr', users: 218 },
  { month: 'May', users: 232 },
  { month: 'Jun', users: 241 },
  { month: 'Jul', users: 248 },
];

export const weeklyApprovals = [
  { day: 'Mon', approved: 12, rejected: 2 },
  { day: 'Tue', approved: 18, rejected: 3 },
  { day: 'Wed', approved: 15, rejected: 1 },
  { day: 'Thu', approved: 22, rejected: 4 },
  { day: 'Fri', approved: 28, rejected: 2 },
  { day: 'Sat', approved: 8, rejected: 0 },
  { day: 'Sun', approved: 3, rejected: 0 },
];

/* ─── Financial ─── */
export const dailyCollections = [
  { day: 'Mon', amount: 98500, transactions: 14 },
  { day: 'Tue', amount: 112400, transactions: 18 },
  { day: 'Wed', amount: 87600, transactions: 12 },
  { day: 'Thu', amount: 125400, transactions: 22 },
  { day: 'Fri', amount: 156800, transactions: 28 },
  { day: 'Sat', amount: 45200, transactions: 8 },
  { day: 'Sun', amount: 12400, transactions: 3 },
];

export const feeBreakdown = [
  { name: 'Tuition', value: 3200000, color: '#dc2626' },
  { name: 'Miscellaneous', value: 580000, color: '#e11d48' },
  { name: 'Laboratory', value: 240000, color: '#059669' },
  { name: 'Library', value: 120000, color: '#f97316' },
  { name: 'Other', value: 86000, color: '#10b981' },
];

export const paymentStatus = [
  { name: 'Fully Paid', value: 1246, color: '#10b981' },
  { name: 'Partial', value: 342, color: '#f59e0b' },
  { name: 'Pending', value: 254, color: '#ef4444' },
];

export const monthlyRevenue = [
  { month: 'Jan', collected: 1.1, target: 1.5 },
  { month: 'Feb', collected: 1.0, target: 1.5 },
  { month: 'Mar', collected: 1.4, target: 1.8 },
  { month: 'Apr', collected: 1.7, target: 2.0 },
  { month: 'May', collected: 2.1, target: 2.5 },
  { month: 'Jun', collected: 2.8, target: 3.0 },
  { month: 'Jul', collected: 4.2, target: 4.5 },
];

export const collectionRate = [
  { week: 'W1', rate: 62 },
  { week: 'W2', rate: 68 },
  { week: 'W3', rate: 71 },
  { week: 'W4', rate: 74 },
  { week: 'W5', rate: 76 },
  { week: 'W6', rate: 78 },
];

export const admissionFunnel = [
  { stage: 'Applied', count: 2100 },
  { stage: 'Reviewed', count: 1680 },
  { stage: 'Approved', count: 1420 },
  { stage: 'Paid', count: 1246 },
  { stage: 'Enrolled', count: 1180 },
];

export const CHART_COLORS = {
  primary: '#dc2626',
  secondary: '#059669',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  cyan: '#10b981',
  orange: '#f97316',
};

export const GRADIENT_IDS = {
  blue: 'gradientBlue',
  purple: 'gradientPurple',
  green: 'gradientGreen',
  orange: 'gradientOrange',
};
