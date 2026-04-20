import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Department, Year } from './dataStore';

export type UserRole = 'admin' | 'staff' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
  year: Year;
  avatar?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

// Mock users for demo
const MOCK_USERS: Record<string, { password: string; user: Omit<User, 'role'> }> = {
  'admin@campconnect.edu': {
    password: 'admin123',
    user: { id: '1', name: 'Dr. Rajesh Kumar', email: 'admin@campconnect.edu', department: 'CSE', year: '1st Year', createdAt: new Date().toISOString() },
  },
  'staff@campconnect.edu': {
    password: 'staff123',
    user: { id: '2', name: 'Prof. Anitha S', email: 'staff@campconnect.edu', department: 'CSE', year: '2nd Year', createdAt: new Date().toISOString() },
  },
  'student@campconnect.edu': {
    password: 'student123',
    user: { id: '3', name: 'Arjun M', email: 'student@campconnect.edu', department: 'CSE', year: '3rd Year', createdAt: new Date().toISOString() },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string, role: UserRole) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1200));

        const mockUser = MOCK_USERS[email];
        if (mockUser && mockUser.password === password) {
          set({
            user: { ...mockUser.user, role },
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid email or password');
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      setLoading: (loading) => set({ isLoading: loading }),
    }),
    { name: 'campconnect-auth' }
  )
);
