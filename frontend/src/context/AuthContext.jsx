import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('rythumitra_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('rythumitra_token'));
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('rythumitra_token')));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .me()
      .then((res) => {
        setUser(res.data);
        localStorage.setItem('rythumitra_user', JSON.stringify(res.data));
      })
      .catch(() => {
        localStorage.removeItem('rythumitra_token');
        localStorage.removeItem('rythumitra_user');
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const saveSession = (authData) => {
    localStorage.setItem('rythumitra_token', authData.token);
    localStorage.setItem('rythumitra_user', JSON.stringify(authData.user));
    setToken(authData.token);
    setUser(authData.user);
    return authData.user;
  };

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    return saveSession(res.data);
  };

  const register = async (payload) => {
    const res = await authApi.register(payload);
    return saveSession(res.data);
  };

  const logout = () => {
    localStorage.removeItem('rythumitra_token');
    localStorage.removeItem('rythumitra_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
