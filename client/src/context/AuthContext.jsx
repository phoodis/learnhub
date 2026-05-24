import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

const STORAGE_KEY = 'learnhub.auth';

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (auth?.token) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
      api.defaults.headers.common.Authorization = `Bearer ${auth.token}`;
    } else {
      localStorage.removeItem(STORAGE_KEY);
      delete api.defaults.headers.common.Authorization;
    }
  }, [auth]);

  async function login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    setAuth({ user: data.user, token: data.token });
    return data.user;
  }

  async function register(payload) {
    const { data } = await api.post('/auth/register', payload);
    setAuth({ user: data.user, token: data.token });
    return data.user;
  }

  function logout() {
    setAuth(null);
  }

  return (
    <AuthContext.Provider value={{ user: auth?.user ?? null, token: auth?.token ?? null, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
