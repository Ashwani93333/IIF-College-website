import React, { createContext, useContext, useState } from 'react';

// Static demo credentials (no backend connection)
export const DEMO_ACCOUNTS = [
  {
    email: "admin@iifccms.edu.in",
    password: "Admin@IIFCCMS2026!",
    name: "IIFCCMS System Administrator",
    role: "ROLE_SUPER_ADMIN",
    roleLabel: "Super Administrator"
  }
];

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

  const [authError, setAuthError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const login = async (usernameOrEmail, password) => {
    setAuthError("");
    setIsLoading(true);

    // Authenticate against static demo accounts only
    const matched = DEMO_ACCOUNTS.find(
      acc => (acc.email.toLowerCase() === usernameOrEmail.trim().toLowerCase() ||
              acc.email.split('@')[0] === usernameOrEmail.trim().toLowerCase()) && 
              acc.password === password
    );

    if (matched) {
      const userData = {
        email: matched.email,
        name: matched.name,
        role: matched.role,
        roleLabel: matched.roleLabel,
        token: "demo-jwt-token-" + Date.now()
      };
      setCurrentUser(userData);
      localStorage.setItem('iifccms_auth_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true };
    } else {
      const err = "Invalid credentials. Please verify your email / username & password, or use the one-click demo login buttons below.";
      setAuthError(err);
      setIsLoading(false);
      return { success: false, error: err };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('iifccms_auth_user');
  };

  const hasRole = (requiredRoles) => {
    if (!currentUser) return false;
    if (currentUser.role === 'ROLE_SUPER_ADMIN' || (currentUser.roles && currentUser.roles.includes('ROLE_SUPER_ADMIN'))) {
      return true;
    }
    if (Array.isArray(requiredRoles)) {
      return requiredRoles.some(r => r === currentUser.role || (currentUser.roles && currentUser.roles.includes(r)));
    }
    return currentUser.role === requiredRoles || (currentUser.roles && currentUser.roles.includes(requiredRoles));
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      isLoading,
      login,
      logout,
      hasRole,
      authError,
      setAuthError,
      demoAccounts: DEMO_ACCOUNTS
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
