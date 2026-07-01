import { Navigate, Outlet } from 'react-router-dom';
import { useAuth, getRoleDashboardPath } from '../../context/AuthContext';

/** Redirects authenticated users to their dashboard; allows guests through. */
export default function GuestRoute() {
  const { user } = useAuth();
  if (user) return <Navigate to={getRoleDashboardPath(user.role)} replace />;
  return <Outlet />;
}
