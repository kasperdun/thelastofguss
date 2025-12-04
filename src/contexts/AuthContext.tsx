import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { AxiosError } from 'axios';
import type { User, LoginCredentials, AuthResponse, ApiError } from '../types';
import { authApi } from '../api/auth.api';
import { storage } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initAuth = async () => {
      const token = storage.getToken();
      if (token) {
        try {
          const currentUser = await authApi.getCurrentUser();
          setUser(currentUser);
        } catch (err) {
          storage.removeToken();
          console.error('Failed to get current user:', err);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response: AuthResponse = await authApi.login(credentials);
      storage.setToken(response.token);
      setUser({ username: response.username, role: response.role });
    } catch (err) {
      const serverMessage = (err as AxiosError<ApiError>)?.response?.data?.message;
      const errorMessage = serverMessage === 'Invalid credentials' 
        ? 'Неверное имя пользователя или пароль' 
        : (serverMessage || 'Неверное имя пользователя или пароль');
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      storage.removeToken();
      setUser(null);
      setError(null);
    }
  };

  const clearError = (): void => {
    setError(null);
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, clearError, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

