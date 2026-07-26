import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role, Student } from '@/types';
import { mockStudent, mockTeacher, SENSEI_EMAIL } from '@/data/mockData';

interface AuthContextValue {
  student: Student | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function detectRole(email: string): Role {
  return email.trim().toLowerCase() === SENSEI_EMAIL ? 'teacher' : 'student';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);

  async function signIn(email: string, password: string) {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (!email || !password) {
      setLoading(false);
      throw new Error('Email dan kata sandi wajib diisi');
    }
    const role = detectRole(email);
    const base = role === 'teacher' ? mockTeacher : mockStudent;
    setStudent({ ...base, email });
    setLoading(false);
  }

  function signOut() {
    setStudent(null);
  }

  return (
    <AuthContext.Provider value={{ student, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
