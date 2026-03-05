import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, LoginCredentials, AuthContextType } from '@/types';
import { mockUsers } from '@/data/mock';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    // Simulação de login - em produção seria uma chamada API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = mockUsers.find(u => u.email === credentials.email);
    if (foundUser) {
      setUser(foundUser);
    } else {
      throw new Error('Credenciais inválidas');
    }
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const hasPermission = useCallback((module: string, action: string) => {
    if (!user) return false;
    // Admin tem todas as permissões
    if (user.roles.some(r => r.name === 'admin')) return true;
    
    // Lógica de permissões por role
    const rolePermissions: Record<string, string[]> = {
      'accountant': ['clients:view', 'clients:create', 'clients:edit', 'obligations:view', 'obligations:create', 'obligations:edit'],
      'fiscal': ['obligations:view', 'obligations:create', 'obligations:edit', 'documents:view'],
      'dp': ['obligations:view', 'documents:view'],
      'financial': ['invoices:view', 'invoices:create', 'invoices:edit', 'financial:view'],
      'support': ['tickets:view', 'tickets:create', 'tickets:edit', 'clients:view'],
      'client': ['portal:view', 'documents:view', 'documents:create', 'obligations:view'],
    };

    const permission = `${module}:${action}`;
    return user.roles.some(role => {
      const permissions = rolePermissions[role.name] || [];
      return permissions.includes(permission);
    });
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
      hasPermission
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
