import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth session on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('cit_token');
      if (token) {
        try {
          const res = await authService.getMe();
          setUser(res.user);
        } catch (error) {
          console.error('Session restore failed:', error);
          localStorage.removeItem('cit_token');
          setUser(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (loginIdentifier, password) => {
    const res = await authService.login({ loginIdentifier, password });
    if (res.token) {
      localStorage.setItem('cit_token', res.token);
      setUser(res.user);
    }
    return res;
  };

  const logout = () => {
    localStorage.removeItem('cit_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
