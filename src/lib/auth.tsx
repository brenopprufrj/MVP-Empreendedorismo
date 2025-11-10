
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { mockUser } from '@/lib/data';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  loading: boolean;
  updateUser: (updatedData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Simulate checking auth state on mount
  React.useEffect(() => {
    // In a real app, you'd check for a Firebase session here.
    // For now, we'll just end the loading state.
    setLoading(false);
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    router.push('/dashboard');
  };

  const logout = () => {
    setUser(null);
    router.push('/login');
  };

  const updateUser = (updatedData: Partial<User>) => {
    if (user) {
      setUser(prevUser => ({...prevUser!, ...updatedData}));
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// A hook for protecting routes
export const useRequireAuth = () => {
    const auth = useAuth();
    const router = useRouter();

    React.useEffect(() => {
        if (!auth.loading && !auth.user) {
            router.push('/login');
        }
    }, [auth, router]);

    return auth;
};
