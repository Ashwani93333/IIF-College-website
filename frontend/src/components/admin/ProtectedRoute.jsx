import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, hasRole, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem', color: 'var(--primary-navy)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>Verifying secure session…</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Please wait while your authorization is confirmed.</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (allowedRoles && !hasRole(allowedRoles)) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--danger-red)' }}>
        <h2>Access Restricted</h2>
        <p>Your current administrative role does not have authorization to view this section.</p>
      </div>
    );
  }

  return children;
}
