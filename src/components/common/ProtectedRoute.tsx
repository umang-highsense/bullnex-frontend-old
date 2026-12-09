// src/components/common/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem("token"); // or your logic (e.g., context, Redux)

  if (!isAuthenticated) {
    return <Navigate to="/loginIn" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
