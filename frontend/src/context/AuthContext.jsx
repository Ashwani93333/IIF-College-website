import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '../api/apiClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('iifccms_auth_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  // Admin routes stay blocked until the stored JWT has been verified against
  // the backend, so a forged localStorage entry cannot open the admin panel.
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const roleLabelFor = (role) => {
    if (role === 'ROLE_SUPER_ADMIN') return 'Super Administrator';
    if (role === 'ROLE_ACADEMIC_ADMIN') return 'Academic Administrator';
    if (role === 'ROLE_ADMISSION_OFFICER') return 'Admission Officer';
    return role ? role.replace('ROLE_', '').replace(/_/g, ' ') : 'Administrator';
  };

  const buildUserFromResponse = (res, token) => {
    const roles = Array.isArray(res.roles) ? res.roles : [];
    // Never assume elevated privileges when the backend omits roles.
    const primaryRole = roles[0] || res.role || 'ROLE_STAFF';
    return {
      email: res.email,
      name: res.fullName || res.username || 'Administrator',
      role: primaryRole,
      roles,
      roleLabel: roleLabelFor(primaryRole),
      token
    };
  };

  const persistSession = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem('iifccms_auth_token', userData.token);
    localStorage.setItem('iifccms_auth_user', JSON.stringify(userData));
    window.dispatchEvent(new CustomEvent('iifccms:auth-changed', { detail: { authenticated: true } }));
  };

  const clearLocalSession = () => {
    setCurrentUser(null);
    localStorage.removeItem('iifccms_auth_token');
    localStorage.removeItem('iifccms_auth_user');
  };

  // Verify any persisted session with the backend on first load. Invalid or
  // expired tokens are discarded, and the admin panel remains protected.
  useEffect(() => {
    let active = true;
    const verifySession = async () => {
      const token = localStorage.getItem('iifccms_auth_token');
      if (!token) {
        clearLocalSession();
        if (active) setAuthLoading(false);
        return;
      }
      try {
        const me = await apiClient.getMe();
        if (!active) return;
        const userData = buildUserFromResponse(me, token);
        setCurrentUser(userData);
        localStorage.setItem('iifccms_auth_user', JSON.stringify(userData));
      } catch {
        if (!active) return;
        clearLocalSession();
        window.dispatchEvent(new CustomEvent('iifccms:auth-changed', { detail: { authenticated: false } }));
      } finally {
        if (active) setAuthLoading(false);
      }
    };
    verifySession();
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep React state in sync when the API layer clears an expired session.
  useEffect(() => {
    const handleAuthChanged = () => {
      try {
        const stored = localStorage.getItem('iifccms_auth_user');
        setCurrentUser(stored ? JSON.parse(stored) : null);
      } catch {
        setCurrentUser(null);
      }
    };
    window.addEventListener('iifccms:auth-changed', handleAuthChanged);
    return () => window.removeEventListener('iifccms:auth-changed', handleAuthChanged);
  }, []);

  const login = async (email, password) => {
    setAuthError("");
    try {
      const res = await apiClient.login(email.trim(), password);
      const userData = buildUserFromResponse(res, res.accessToken);
      persistSession(userData);
      return { success: true };
    } catch (apiErr) {
      // Never fall back to hard-coded credentials. Access is granted only by
      // the backend's authenticated identity provider.
      let message;
      if (apiErr?.status === 0) {
        message = "Unable to reach the secure authentication server. Please try again.";
      } else if (apiErr?.status === 429) {
        message = apiErr.message || "Too many failed attempts. Please try again later.";
      } else {
        message = "Invalid credentials. Please verify your email and password.";
      }
      setAuthError(message);
      return { success: false, error: message };
    }
  };

  const logout = () => {
    clearLocalSession();
    window.dispatchEvent(new CustomEvent('iifccms:auth-changed', { detail: { authenticated: false } }));
  };

  const hasRole = (requiredRoles) => {
    if (!currentUser) return false;
    if (currentUser.role === 'ROLE_SUPER_ADMIN') return true;
    if (Array.isArray(requiredRoles)) {
      return requiredRoles.includes(currentUser.role);
    }
    return currentUser.role === requiredRoles;
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      authLoading,
      login,
      logout,
      hasRole,
      authError,
      setAuthError
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
