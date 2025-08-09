import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

const STORAGE_KEY = 'td_auth_user_v1';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw) as AuthUser);
      } catch {
        // ignore
      }
    }
  }, []);

  const persist = (u: AuthUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login = async (email: string, password: string) => {
    // Demo credentials gate when API is not integrated yet
    const demoEmail = 'fahad@gmail.com';
    const demoPass = 'abc@123';
    if (email !== demoEmail || password !== demoPass) {
      throw new Error('Invalid credentials');
    }
    const mockUser: AuthUser = { id: 'tutor-uid-1', name: 'Fahad', email };
    persist(mockUser);
  };

  const register = async (name: string, email: string, _password: string) => {
    // Mock register: create and login
    const mockUser: AuthUser = { id: 'tutor-uid-1', name: name || email.split('@')[0] || 'Tutor', email };
    persist(mockUser);
  };

  const logout = () => persist(null);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, login, register, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);


