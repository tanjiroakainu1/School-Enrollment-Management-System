import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, RadialBarChart, RadialBar,
} from 'recharts';
import ChartCard, { ChartGrid } from './ChartCard';
import {
  TrendingUp, Users, PieChart as PieIcon, BarChart3, Wallet, Activity,
  Target, Layers, ArrowUpRight,
} from 'lucide-react';
import {
  monthlyEnrollments, enrollmentByProgram, applicationStatus, usersByRole,
  userGrowth, weeklyApprovals, dailyCollections, feeBreakdown, paymentStatus,
  monthlyRevenue, collectionRate, admissionFunnel, CHART_COLORS,
} from '../../data/chartData';

/* ─── SVG Gradient defs ─── */
function ChartGradients() {
  return (
    <svg width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dc2626" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#059669" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#059669" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="gradOrange" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const axisStyle = { fontSize: 11, fill: '#94a3b8', fontWeight: 500 };

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-slate-200 dark:border-slate-600 rounded-xl shadow-xl p-3 text-xs">
      <p className="font-bold text-slate-700 dark:text-slate-200 mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          {p.name}: <span className="font-bold text-slate-900 dark:text-slate-100">{typeof p.value === 'number' && p.value > 1000 ? p.value.toLocaleString() : p.value}</span>
        </p>
      ))}
    </div>
  );
}

const CHART_H = 260;
const CHART_H_SM = 220;

/* ─── Individual Charts ─── */
export function EnrollmentTrendChart({ height = CHART_H }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={monthlyEnrollments} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="enrolled" name="Enrolled" stroke="#dc2626" strokeWidth={2.5} fill="url(#gradBlue)" dot={{ r: 4, fill: '#dc2626', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6, strokeWidth: 2 }} />
          <Area type="monotone" dataKey="applications" name="Applications" stroke="#059669" strokeWidth={2.5} fill="url(#gradPurple)" dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff' }} />
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
}

export function RevenueAreaChart({ height = CHART_H }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={monthlyEnrollments} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} unit="M" />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" name="Revenue (₱M)" stroke="#10b981" strokeWidth={2.5} fill="url(#gradGreen)" dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
}

export function ProgramBarChart({ height = CHART_H }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={enrollmentByProgram} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="program" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="enrolled" name="Enrolled" fill="url(#barBlue)" radius={[8, 8, 0, 0]} maxBarSize={48} />
          <Bar dataKey="capacity" name="Capacity" fill="#e2e8f0" radius={[8, 8, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

export function ApplicationPieChart({ height = CHART_H_SM }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={applicationStatus} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" nameKey="name" strokeWidth={2} stroke="#fff">
          {applicationStatus.map((e) => <Cell key={e.name} fill={e.color} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function UsersRolePieChart({ height = CHART_H_SM }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={usersByRole} cx="50%" cy="50%" innerRadius={50} outerRadius={82} paddingAngle={3} dataKey="count" nameKey="role" strokeWidth={2} stroke="#fff">
          {usersByRole.map((e) => <Cell key={e.role} fill={e.color} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function UserGrowthLineChart({ height = CHART_H_SM }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={userGrowth} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Line type="monotone" dataKey="users" name="Total Users" stroke="#dc2626" strokeWidth={3} dot={{ r: 5, fill: '#dc2626', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 7 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function WeeklyApprovalsChart({ height = CHART_H }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={weeklyApprovals} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="approved" name="Approved" fill="url(#barGreen)" radius={[6, 6, 0, 0]} maxBarSize={36} />
          <Bar dataKey="rejected" name="Rejected" fill="#fca5a5" radius={[6, 6, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

export function DailyCollectionsChart({ height = CHART_H }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={dailyCollections} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
          <YAxis yAxisId="right" orientation="right" tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar yAxisId="left" dataKey="amount" name="Amount (₱)" fill="url(#barGreen)" radius={[8, 8, 0, 0]} maxBarSize={40} />
          <Line yAxisId="right" type="monotone" dataKey="transactions" name="Transactions" stroke="#f97316" strokeWidth={2.5} dot={{ r: 4, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </>
  );
}

export function FeeBreakdownPieChart({ height = CHART_H }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={feeBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value" nameKey="name" strokeWidth={2} stroke="#fff">
          {feeBreakdown.map((e) => <Cell key={e.name} fill={e.color} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function PaymentStatusPieChart({ height = CHART_H_SM }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={paymentStatus} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" nameKey="name" strokeWidth={2} stroke="#fff">
          {paymentStatus.map((e) => <Cell key={e.name} fill={e.color} />)}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function RevenueTargetChart({ height = CHART_H }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={monthlyRevenue} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} unit="M" />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="collected" name="Collected (₱M)" fill={CHART_COLORS.primary} radius={[6, 6, 0, 0]} maxBarSize={36} />
        <Line type="monotone" dataKey="target" name="Target (₱M)" stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="6 3" dot={{ r: 4, fill: '#f59e0b' }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function CollectionRateChart({ height = CHART_H_SM }: { height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={collectionRate} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="week" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} domain={[50, 100]} unit="%" />
        <Tooltip content={<CustomTooltip />} />
        <Line type="monotone" dataKey="rate" name="Collection Rate" stroke="#059669" strokeWidth={3} dot={{ r: 5, fill: '#059669', stroke: '#fff', strokeWidth: 2 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function AdmissionFunnelChart({ height = CHART_H }: { height?: number }) {
  const data = admissionFunnel.map((d, i) => ({ ...d, fill: ['#dc2626', '#e11d48', '#f43f5e', '#059669', '#10b981'][i] }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
        <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="stage" tick={{ ...axisStyle, fontSize: 10 }} axisLine={false} tickLine={false} width={70} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" name="Students" radius={[0, 8, 8, 0]} maxBarSize={28}>
          {data.map((e) => <Cell key={e.stage} fill={e.fill} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CapacityRadialChart({ height = CHART_H_SM }: { height?: number }) {
  const data = enrollmentByProgram.slice(0, 4).map((p) => ({ name: p.program, fill: p.fill, value: p.fill }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={data} startAngle={180} endAngle={0}>
        <RadialBar background dataKey="value" cornerRadius={6} />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 10, fontWeight: 600 }} />
        <Tooltip content={<CustomTooltip />} />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}

/* ─── Page Chart Sections ─── */
export function SuperAdminCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Enrollment Trend" subtitle="Applications vs enrolled students" icon={TrendingUp} badge="Live" iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <EnrollmentTrendChart />
      </ChartCard>
      <ChartCard title="Revenue Overview" subtitle="Monthly collections (₱ millions)" icon={Wallet} iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <RevenueAreaChart />
      </ChartCard>
      <ChartCard title="Enrollment by Program" subtitle="Enrolled vs capacity" icon={BarChart3} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <ProgramBarChart />
      </ChartCard>
      <ChartCard title="Application Status" subtitle="Current semester breakdown" icon={PieIcon} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <ApplicationPieChart />
      </ChartCard>
    </ChartGrid>
  );
}

export function UsersRoleBarChart({ height = 200 }: { height?: number }) {
  return (
    <>
      <ChartGradients />
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={usersByRole} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="role" tick={{ ...axisStyle, fontSize: 9 }} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Users" radius={[8, 8, 0, 0]} maxBarSize={48}>
            {usersByRole.map((e) => <Cell key={e.role} fill={e.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

export function UserManagementCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Users by Role" subtitle="System-wide distribution" icon={Users} iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <UsersRolePieChart />
      </ChartCard>
      <ChartCard title="User Growth" subtitle="Total registered users" icon={TrendingUp} badge="+12 this month" iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <UserGrowthLineChart />
      </ChartCard>
      <ChartCard title="Role Distribution" subtitle="Active accounts by type" icon={Layers} className="lg:col-span-2" iconColor="bg-gradient-to-br from-emerald-500 to-red-600">
        <UsersRoleBarChart />
      </ChartCard>
    </ChartGrid>
  );
}

export function SystemReportsCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Enrollment Analytics" subtitle="Monthly enrollment & applications" icon={Activity} badge="2026" iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <EnrollmentTrendChart />
      </ChartCard>
      <ChartCard title="Admission Funnel" subtitle="Application to enrollment pipeline" icon={Target} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <AdmissionFunnelChart />
      </ChartCard>
      <ChartCard title="Program Enrollment" subtitle="By degree program" icon={BarChart3} iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <ProgramBarChart />
      </ChartCard>
      <ChartCard title="Revenue vs Target" subtitle="Monthly collection performance" icon={ArrowUpRight} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <RevenueTargetChart />
      </ChartCard>
      <ChartCard title="Application Breakdown" subtitle="Status distribution" icon={PieIcon} iconColor="bg-gradient-to-br from-rose-500 to-pink-600">
        <ApplicationPieChart />
      </ChartCard>
      <ChartCard title="Section Capacity" subtitle="Fill rate by program" icon={Layers} iconColor="bg-gradient-to-br from-emerald-500 to-red-600">
        <CapacityRadialChart />
      </ChartCard>
    </ChartGrid>
  );
}

export function RegistrarCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Application Status" subtitle="Current pipeline overview" icon={PieIcon} iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <ApplicationPieChart />
      </ChartCard>
      <ChartCard title="Weekly Approvals" subtitle="Approved vs rejected" icon={BarChart3} badge="This week" iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <WeeklyApprovalsChart />
      </ChartCard>
      <ChartCard title="Enrollment by Program" subtitle="Student distribution" icon={TrendingUp} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <ProgramBarChart />
      </ChartCard>
      <ChartCard title="Admission Funnel" subtitle="Application stages" icon={Target} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <AdmissionFunnelChart height={220} />
      </ChartCard>
    </ChartGrid>
  );
}

export function EnrollmentReportsCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Enrollment Trend" subtitle="Semester-over-semester growth" icon={TrendingUp} badge="1st Sem 2026" iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <EnrollmentTrendChart />
      </ChartCard>
      <ChartCard title="Program Breakdown" subtitle="Enrolled students per program" icon={BarChart3} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <ProgramBarChart />
      </ChartCard>
      <ChartCard title="Application Status" subtitle="Pending, approved, rejected" icon={PieIcon} iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <ApplicationPieChart />
      </ChartCard>
      <ChartCard title="Section Capacity" subtitle="Fill rate analysis" icon={Layers} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <CapacityRadialChart />
      </ChartCard>
      <ChartCard title="Weekly Processing" subtitle="Registrar approval activity" icon={Activity} className="lg:col-span-2" iconColor="bg-gradient-to-br from-emerald-500 to-red-600">
        <WeeklyApprovalsChart height={200} />
      </ChartCard>
    </ChartGrid>
  );
}

export function CashierCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Daily Collections" subtitle="Amount & transaction count" icon={Wallet} badge="This week" iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <DailyCollectionsChart />
      </ChartCard>
      <ChartCard title="Payment Status" subtitle="Student payment breakdown" icon={PieIcon} iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <PaymentStatusPieChart />
      </ChartCard>
      <ChartCard title="Monthly Revenue" subtitle="Collections trend (₱M)" icon={TrendingUp} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <RevenueAreaChart />
      </ChartCard>
      <ChartCard title="Collection Rate" subtitle="Weekly improvement" icon={ArrowUpRight} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <CollectionRateChart />
      </ChartCard>
    </ChartGrid>
  );
}

export function FinancialReportsCharts() {
  return (
    <ChartGrid cols={2}>
      <ChartCard title="Daily Collections" subtitle="This week's transactions" icon={Wallet} badge="Live" iconColor="bg-gradient-to-br from-emerald-500 to-teal-600">
        <DailyCollectionsChart />
      </ChartCard>
      <ChartCard title="Fee Breakdown" subtitle="Revenue by fee type" icon={PieIcon} iconColor="bg-gradient-to-br from-rose-500 to-red-600">
        <FeeBreakdownPieChart />
      </ChartCard>
      <ChartCard title="Revenue vs Target" subtitle="Monthly performance (₱M)" icon={Target} iconColor="bg-gradient-to-br from-red-500 to-rose-600">
        <RevenueTargetChart />
      </ChartCard>
      <ChartCard title="Payment Status" subtitle="Fully paid, partial, pending" icon={BarChart3} iconColor="bg-gradient-to-br from-orange-500 to-amber-600">
        <PaymentStatusPieChart />
      </ChartCard>
      <ChartCard title="Collection Rate Trend" subtitle="Weekly collection percentage" icon={TrendingUp} className="lg:col-span-2" iconColor="bg-gradient-to-br from-emerald-500 to-red-600">
        <CollectionRateChart height={200} />
      </ChartCard>
    </ChartGrid>
  );
}
