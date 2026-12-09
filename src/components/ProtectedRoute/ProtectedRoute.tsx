// src/components/common/ProtectedRoute.tsx
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Navigate, Outlet, useLocation } from 'react-router';

interface ProtectedRouteProps {
  roles?: string[];
  children?: React.ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
  const { isAuthenticated, userRole, loading } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  
  const sessionkey = localStorage.getItem('sessionkey');

  // Show loading state while auth is being initialized
  if (loading) {
    return <div>Loading...</div>; // Or your custom loading component
  }

  if (!isAuthenticated || !sessionkey) {
    return <Navigate to="/loginIn" state={{ from: location }} replace />;
  }

  if (userRole === 'superadmin') {
    return children ? children : <Outlet />;
  }

  if (roles && (!userRole || !roles.includes(userRole))) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;