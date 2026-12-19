import { create } from 'zustand';

import { authUseCases } from '../../core/di';
import { User } from '../../domain/entities/User';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  authResolved: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  initAuthListener: () => () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  authResolved: false,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const user = await authUseCases.login.execute(email.trim(), password);
      set({ user, loading: false, authResolved: true });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Login failed.',
        loading: false,
      });
      return false;
    }
  },

  register: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const user = await authUseCases.register.execute(email.trim(), password);
      set({ user, loading: false, authResolved: true });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Registration failed.',
        loading: false,
      });
      return false;
    }
  },

  logout: async () => {
    set({ loading: true, error: null });
    try {
      await authUseCases.logout.execute();
      set({ user: null, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Logout failed.',
        loading: false,
      });
    }
  },

  initAuthListener: () => authUseCases.repository.observeUser((user) => {
    set({ user, authResolved: true, loading: false });
  }),

  clearError: () => set({ error: null }),
}));
