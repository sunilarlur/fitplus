import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // If initial local storage check is still running, show a loading indicator
  if (loading) {
    return (
      <div style={{ display: 'flex', flex: '1', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  // If user is not authenticated, redirect to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render children (if specified) or let react-routerOutlet proceed
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
