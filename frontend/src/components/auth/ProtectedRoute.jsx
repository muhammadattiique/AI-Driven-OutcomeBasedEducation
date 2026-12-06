import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

/**
 * Frontend Protected Route Abstraction
 * NOTE: Frontend route guards provide UX routing only.
 * Real authorization & JWT/session enforcement will be performed by the Spring Boot backend.
 */
export function ProtectedRoute({ allowedRoles, children }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/auth/access-denied" replace />;
  }

  return children;
}
