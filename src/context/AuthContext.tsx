import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types';
import { ROLE_ACCOUNTS, findAccountByCredentials, getRoleAccount } from '../data/roleAccounts';

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => { success: boolean; error?: string };
  register: (data: RegisterData) => { success: boolean; error?: string };
  quickLogin: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const REGISTERED_KEY = 'sem_registered_users';

function loadRegistered(): User[] {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRegistered(users: User[]) {
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(users));
}

function accountToUser(account: (typeof ROLE_ACCOUNTS)[0]): User {
  return { id: account.role, name: account.name, email: account.email, role: account.role };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sem_user');
    return saved ? JSON.parse(saved) : null;
  });

  const persistUser = (u: User) => {
    setUser(u);
    localStorage.setItem('sem_user', JSON.stringify(u));
  };

  const login = (email: string, password: string, role: UserRole) => {
    const account = findAccountByCredentials(email, password, role);
    if (account) {
      persistUser(accountToUser(account));
      return { success: true };
    }

    const registered = loadRegistered();
    const match = registered.find(
      (u) => u.email === email && u.role === role
    );
    if (match) {
      const stored = JSON.parse(localStorage.getItem(`${REGISTERED_KEY}_pw`) || '{}');
      if (stored[email] === password) {
        persistUser(match);
        return { success: true };
      }
    }

    return { success: false, error: 'Invalid email, password, or role. Use demo credentials or register.' };
  };

  const register = ({ name, email, password }: RegisterData) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return { success: false, error: 'All fields are required.' };
    }
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    const exists = ROLE_ACCOUNTS.some((a) => a.email === email) ||
      loadRegistered().some((u) => u.email === email);
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `reg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role: 'student',
    };

    const registered = loadRegistered();
    registered.push(newUser);
    saveRegistered(registered);

    const passwords = JSON.parse(localStorage.getItem(`${REGISTERED_KEY}_pw`) || '{}');
    passwords[email.trim()] = password;
    localStorage.setItem(`${REGISTERED_KEY}_pw`, JSON.stringify(passwords));

    persistUser(newUser);
    return { success: true };
  };

  const quickLogin = (role: UserRole) => {
    persistUser(accountToUser(getRoleAccount(role)));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sem_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, quickLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function getRoleDashboardPath(role: UserRole): string {
  return getRoleAccount(role).dashboardPath;
}

export function getRoleLabel(role: UserRole): string {
  return getRoleAccount(role).label;
}
