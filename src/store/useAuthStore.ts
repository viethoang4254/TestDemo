import { create } from 'zustand';

interface User {
  id: number;
  username: string;
  fullName?: string;
  email: string;
  roles: string[];
}

interface AuthState {
  user: User | null;
  token: string | null;
  initializeAuth: () => void;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

const clearAuthStorage = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  document.cookie = 'token=; path=/; max-age=0';
  document.cookie = 'role=; path=/; max-age=0';
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  initializeAuth: () => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      clearAuthStorage();
      set({ user: null, token: null });
      return;
    }

    try {
      const user = JSON.parse(storedUser) as User;
      set({ user, token });
    } catch {
      clearAuthStorage();
      set({ user: null, token: null });
    }
  },
  setAuth: (user, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
    document.cookie = `role=${user.roles[0] ?? ''}; path=/; max-age=86400; SameSite=Lax`;
    set({ user, token });
  },
  logout: () => {
    clearAuthStorage();
    set({ user: null, token: null });
  },
}));
