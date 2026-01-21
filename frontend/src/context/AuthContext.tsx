import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Usuarios de prueba (en producción esto vendría del backend)
const USERS: Record<string, { password: string; name: string; role: 'admin' | 'user' | 'analyst' }> = {
  'admin': { password: 'admin123', name: 'Administrador', role: 'admin' },
  'usuario': { password: 'usuario123', name: 'Usuario Normal', role: 'user' },
  'analista': { password: 'analista123', name: 'Analista de Seguridad', role: 'analyst' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Recuperar sesión al cargar
  useEffect(() => {
    const savedSession = localStorage.getItem('sintiaSession');
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        if (session.isAuthenticated && session.user) {
          setIsAuthenticated(true);
          setUser(session.user);
        }
      } catch {
        localStorage.removeItem('sintiaSession');
      }
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const userData = USERS[username];
    if (userData && userData.password === password) {
      const newUser: User = {
        username,
        name: userData.name,
        role: userData.role,
      };
      setIsAuthenticated(true);
      setUser(newUser);
      localStorage.setItem('sintiaSession', JSON.stringify({
        isAuthenticated: true,
        user: newUser,
      }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('sintiaSession');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
