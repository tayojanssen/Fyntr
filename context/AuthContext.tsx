import React, { createContext, useContext, useState, useEffect } from 'react';
import { SEED_USER_ID } from '../constants';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  signup: (email: string, pass: string, name: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const USERS_KEY = 'fyntr_users_v1';
const SESSION_KEY = 'fyntr_session_v1';

// Seed User Data
const SEED_USER = {
  id: SEED_USER_ID,
  email: 'tayo@live.nl',
  password: 'secure123', // CHANGE THIS if needed
  name: 'Tayo'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      setUser(JSON.parse(session));
    }
    
    // Initialize users in local storage if not present, adding the seed user
    const usersStr = localStorage.getItem(USERS_KEY);
    if (!usersStr) {
      localStorage.setItem(USERS_KEY, JSON.stringify([SEED_USER]));
    } else {
        // Ensure seed user always exists (for this demo/MVP)
        const users = JSON.parse(usersStr);
        if (!users.find((u: any) => u.email === SEED_USER.email)) {
            users.push(SEED_USER);
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
    }
  }, []);

  const login = (email: string, pass: string): boolean => {
    const usersStr = localStorage.getItem(USERS_KEY);
    const users = usersStr ? JSON.parse(usersStr) : [SEED_USER];
    
    // Simple matching
    const match = users.find((u: any) => u.email === email && u.password === pass);
    
    if (match) {
      const userData = { id: match.id, email: match.email, name: match.name };
      setUser(userData);
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = (email: string, pass: string, name: string): boolean => {
    const usersStr = localStorage.getItem(USERS_KEY);
    const users = usersStr ? JSON.parse(usersStr) : [];
    
    if (users.find((u: any) => u.email === email)) {
      return false; // User exists
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      password: pass,
      name
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Auto login
    const userData = { id: newUser.id, email: newUser.email, name: newUser.name };
    setUser(userData);
    localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};