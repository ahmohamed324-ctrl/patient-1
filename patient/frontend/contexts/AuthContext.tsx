import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch, apiJson } from '../lib/api';

export type AuthUser = {
  id: number;
  full_name: string;
  email: string;
  role: string;
};

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
  login: (email: string, password: string, loginType: 'patient' | 'doctor' | 'clinic') => Promise<{ redirect: string | null }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await apiJson<{ authenticated: boolean; user?: AuthUser }>('/auth/me.php');
      if (data.authenticated && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(
    async (email: string, password: string, loginType: 'patient' | 'doctor' | 'clinic') => {
      const data = await apiJson<{ success: boolean; redirect?: string | null; error?: string; user?: AuthUser }>(
        '/auth/login.php',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, login_type: loginType }),
        }
      );
      if (data.user) {
        setUser(data.user);
      }
      return { redirect: data.redirect ?? null };
    },
    []
  );

  const logout = useCallback(async () => {
    await apiFetch('/auth/logout.php', { method: 'POST' });
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, refresh, login, logout }),
    [user, loading, refresh, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
