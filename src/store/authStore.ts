import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { authApi, User } from '../api/auth';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  setToken: (token: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const { data } = await authApi.me();
      set({ user: data, isAuthenticated: true });
    } catch {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    try {
      await authApi.logout();
    } finally {
      await SecureStore.deleteItemAsync('access_token');
      set({ user: null, isAuthenticated: false });
    }
  },

  setToken: async (token: string) => {
    await SecureStore.setItemAsync('access_token', token);
  },
}));
