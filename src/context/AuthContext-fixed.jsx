import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const DEMO_ACCOUNTS = [
  {
    id: 1,
    email: 'admin@barbershop.com',
    password: 'admin123',
    name: 'Nguyễn Văn Admin',
    role: 'admin',
    permissions: ['all']
  },
  {
    id: 2,
    email: 'manager@barbershop.com',
    password: 'manager123',
    name: 'Trần Thị Manager',
    role: 'manager',
    permissions: ['appointments', 'chat', 'dashboard']
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = async (email, password) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const account = DEMO_ACCOUNTS.find(
      acc => acc.email === email && acc.password === password
    );
    
    if (account) {
      const { password: _, ...userWithoutPassword } = account;
      setUser(userWithoutPassword);
      localStorage.setItem('barbershop_user', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { success: false, error: 'Email hoặc mật khẩu không đúng' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('barbershop_user');
  };

  const checkAuthStatus = () => {
    try {
      const savedUser = localStorage.getItem('barbershop_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem('barbershop_user');
    }
    setIsLoading(false);
  };

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Check if user has permission
  const hasPermission = (permission) => {
    if (!user) return false;
    if (user.permissions.includes('all')) return true;
    return user.permissions.includes(permission);
  };

  const value = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user,
    hasPermission,
    DEMO_ACCOUNTS
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
