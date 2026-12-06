import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/auth/authService';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'obe_session';
const AUTH_TOKEN_KEY = 'obe_token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [accessibilityPrefs, setAccessibilityPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem('obe_a11y_prefs');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return { highContrast: false, largeText: false, reducedMotion: false };
  });

  useEffect(() => {
    const handleExpired =() => {
      setUser(null);
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
    };
    window.addEventListener('obe:session-expired', handleExpired);
    return () => window.removeEventListener('obe:session-expired', handleExpired);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('text-[17px]', Boolean(accessibilityPrefs.largeText));
    try {
      localStorage.setItem('obe_a11y_prefs', JSON.stringify(accessibilityPrefs));
    } catch {
      // ignore
    }
  }, [accessibilityPrefs]);

  const persistUser = (nextUser, token) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
        if (token) sessionStorage.setItem(AUTH_TOKEN_KEY, token);
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        sessionStorage.removeItem(AUTH_TOKEN_KEY);
      }
    } catch {
      // ignore
    }
  };

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    persistUser(res.user, res.token);
    return res;
  };

  const switchRole = async (role) => {
    const res = await authService.switchRole(role);
    persistUser(res.user, res.token);
    return res.user;
  };

  const logout =() => {
    persistUser(null, null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
        switchRole,
        updateProfile,
        accessibilityPrefs,
        setAccessibilityPrefs,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
