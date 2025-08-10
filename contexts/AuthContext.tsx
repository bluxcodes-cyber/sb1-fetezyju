import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export type UserRole = 'student' | 'instructor' | 'driver' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  canBeDriver: boolean;
  rating: number;
  totalRides: number;
  totalLessons: number;
  approvalStatus: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
  }) => Promise<void>;
  logout: () => Promise<void>;
  isDriverMode: boolean;
  switchToDriverMode: () => void;
  switchToInstructorMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDriverMode, setIsDriverMode] = useState(false);

  useEffect(() => {
    // Verificar se há usuário salvo localmente
    checkStoredUser();
  }, []);

  const checkStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('driroad_user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      }
    } catch (error) {
      console.log('Erro ao verificar usuário salvo:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setLoading(true);
    
    try {
      // Simular login para desenvolvimento
      const mockUser: User = {
        id: 'demo-user-' + Date.now(),
        name: 'João Silva',
        email: email,
        phone: '(11) 99999-9999',
        role: 'student',
        isActive: true,
        canBeDriver: false,
        rating: 4.8,
        totalRides: 15,
        totalLessons: 8,
        approvalStatus: 'approved',
        createdAt: new Date().toISOString(),
      };
      
      // Salvar usuário localmente
      await AsyncStorage.setItem('driroad_user', JSON.stringify(mockUser));
      setUser(mockUser);
      
    } catch (error) {
      throw new Error('Falha na autenticação');
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
  }) => {
    setLoading(true);
    
    try {
      // Simular registro para desenvolvimento
      const newUser: User = {
        id: 'demo-user-' + Date.now(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        role: userData.role,
        isActive: true,
        canBeDriver: userData.role === 'instructor' || userData.role === 'driver',
        rating: 5.0,
        totalRides: 0,
        totalLessons: 0,
        approvalStatus: 'approved',
        createdAt: new Date().toISOString(),
      };
      
      // Salvar usuário localmente
      await AsyncStorage.setItem('driroad_user', JSON.stringify(newUser));
      
    } catch (error) {
      throw new Error('Falha no cadastro');
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('driroad_user');
      setUser(null);
      setIsDriverMode(false);
    } catch (error) {
      console.log('Erro no logout:', error);
      // Forçar logout local
      setUser(null);
      setIsDriverMode(false);
    }
  };

  const switchToDriverMode = () => {
    if (user?.canBeDriver && user?.approvalStatus === 'approved') {
      setIsDriverMode(true);
    }
  };

  const switchToInstructorMode = () => {
    setIsDriverMode(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loading,
      login,
      register,
      logout,
      isDriverMode,
      switchToDriverMode,
      switchToInstructorMode,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}