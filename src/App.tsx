import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, getRoleDashboardPath } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ChatbotProvider } from './context/ChatbotContext';
import FloatingChatbot from './components/chatbot/FloatingChatbot';
import ProtectedRoute from './components/auth/ProtectedRoute';
import GuestRoute from './components/auth/GuestRoute';
import HomePage from './pages/HomePage';
import { LoginPage, RegisterPage } from './pages/AuthPage';

import SuperAdminDashboard from './roles/super-admin/SuperAdminDashboard';
import ManageUsers from './roles/super-admin/ManageUsers';
import EnrollmentSettings from './roles/super-admin/EnrollmentSettings';
import SchoolYearManagement from './roles/super-admin/SchoolYearManagement';
import EnrollmentRecords from './roles/super-admin/EnrollmentRecords';
import SystemReports from './roles/super-admin/SystemReports';
import BackupRestore from './roles/super-admin/BackupRestore';

import RegistrarDashboard from './roles/registrar/RegistrarDashboard';
import ManageApplications from './roles/registrar/ManageApplications';
import ApproveEnrollment from './roles/registrar/ApproveEnrollment';
import VerifyRequirements from './roles/registrar/VerifyRequirements';
import SectionAssignment from './roles/registrar/SectionAssignment';
import SubjectsSchedules from './roles/registrar/SubjectsSchedules';
import RegistrarEnrollmentRecords from './roles/registrar/RegistrarEnrollmentRecords';
import EnrollmentReports from './roles/registrar/EnrollmentReports';

import CashierDashboard from './roles/cashier/CashierDashboard';
import AssessFees from './roles/cashier/AssessFees';
import RecordPayments from './roles/cashier/RecordPayments';
import GenerateReceipts from './roles/cashier/GenerateReceipts';
import PaymentBalances from './roles/cashier/PaymentBalances';
import PaymentConfirmations from './roles/cashier/PaymentConfirmations';
import FinancialReports from './roles/cashier/FinancialReports';
import PaymentHistory from './roles/cashier/PaymentHistory';

import StudentDashboard from './roles/student/StudentDashboard';
import EnrollmentApplication from './roles/student/EnrollmentApplication';
import UploadDocuments from './roles/student/UploadDocuments';
import SelectSubjects from './roles/student/SelectSubjects';
import EnrollmentStatus from './roles/student/EnrollmentStatus';
import ClassSchedule from './roles/student/ClassSchedule';
import FeeAssessment from './roles/student/FeeAssessment';
import StudentPaymentHistory from './roles/student/StudentPaymentHistory';
import DownloadForms from './roles/student/DownloadForms';
import Notifications from './roles/student/Notifications';

function RootRedirect() {
  const { user } = useAuth();
  if (user) return <Navigate to={getRoleDashboardPath(user.role)} replace />;
  return <Navigate to="/home" replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <ChatbotProvider>
        <Routes>
          <Route path="/" element={<RootRedirect />} />

          <Route element={<GuestRoute />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['super-admin']} />}>
            <Route path="/super-admin" element={<SuperAdminDashboard />} />
            <Route path="/super-admin/users" element={<ManageUsers />} />
            <Route path="/super-admin/settings" element={<EnrollmentSettings />} />
            <Route path="/super-admin/school-year" element={<SchoolYearManagement />} />
            <Route path="/super-admin/enrollments" element={<EnrollmentRecords />} />
            <Route path="/super-admin/reports" element={<SystemReports />} />
            <Route path="/super-admin/backup" element={<BackupRestore />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['registrar']} />}>
            <Route path="/registrar" element={<RegistrarDashboard />} />
            <Route path="/registrar/applications" element={<ManageApplications />} />
            <Route path="/registrar/approve" element={<ApproveEnrollment />} />
            <Route path="/registrar/requirements" element={<VerifyRequirements />} />
            <Route path="/registrar/sections" element={<SectionAssignment />} />
            <Route path="/registrar/subjects" element={<SubjectsSchedules />} />
            <Route path="/registrar/enrollments" element={<RegistrarEnrollmentRecords />} />
            <Route path="/registrar/reports" element={<EnrollmentReports />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['cashier']} />}>
            <Route path="/cashier" element={<CashierDashboard />} />
            <Route path="/cashier/assess-fees" element={<AssessFees />} />
            <Route path="/cashier/payments" element={<RecordPayments />} />
            <Route path="/cashier/receipts" element={<GenerateReceipts />} />
            <Route path="/cashier/balances" element={<PaymentBalances />} />
            <Route path="/cashier/confirmations" element={<PaymentConfirmations />} />
            <Route path="/cashier/reports" element={<FinancialReports />} />
            <Route path="/cashier/history" element={<PaymentHistory />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/apply" element={<EnrollmentApplication />} />
            <Route path="/student/documents" element={<UploadDocuments />} />
            <Route path="/student/subjects" element={<SelectSubjects />} />
            <Route path="/student/status" element={<EnrollmentStatus />} />
            <Route path="/student/schedule" element={<ClassSchedule />} />
            <Route path="/student/fees" element={<FeeAssessment />} />
            <Route path="/student/payments" element={<StudentPaymentHistory />} />
            <Route path="/student/forms" element={<DownloadForms />} />
            <Route path="/student/notifications" element={<Notifications />} />
          </Route>

          <Route path="*" element={<RootRedirect />} />
        </Routes>
        <FloatingChatbot />
        </ChatbotProvider>
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  );
}
