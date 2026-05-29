import AsyncStorage from '@react-native-async-storage/async-storage';
import { User as FirebaseUser } from 'firebase/auth';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { apiLogin, apiLogout, apiRegister, apiUpdateName } from '../api/auth';
import { getAuthErrorMessage, mapFirebaseUser } from '../services/auth.service';
import { User } from '../types/visit';
import { useVisitsStore } from './visits.store';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateName: (name: string) => Promise<void>;
  setAvatar: (uri: string) => void;
  syncFromFirebase: (firebaseUser: FirebaseUser | null) => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      hasHydrated: false,

      login: async (email, password) => {
        try {
          const user = await apiLogin(email, password);
          set({ user, isAuthenticated: true });
          await useVisitsStore.getState().loadVisits(user.id);
        } catch (error) {
          throw new Error(getAuthErrorMessage(error));
        }
      },

      register: async (name, email, password) => {
        try {
          const user = await apiRegister(name, email, password);
          set({ user, isAuthenticated: true });
          useVisitsStore.getState().clearVisits();
        } catch (error) {
          throw new Error(getAuthErrorMessage(error));
        }
      },

      logout: async () => {
        await apiLogout();
        useVisitsStore.getState().clearVisits();
        set({ user: null, isAuthenticated: false });
      },

      updateName: async (name) => {
        try {
          const user = await apiUpdateName(name);
          set({ user });
        } catch (error) {
          throw new Error(getAuthErrorMessage(error));
        }
      },

      setAvatar: (uri) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                avatarUri: uri,
              }
            : null,
        })),

      syncFromFirebase: (firebaseUser) => {
        if (firebaseUser) {
          const user = mapFirebaseUser(firebaseUser);
          set({ user, isAuthenticated: true });
          void useVisitsStore.getState().loadVisits(user.id);
          return;
        }

        useVisitsStore.getState().clearVisits();
        set({ user: null, isAuthenticated: false });
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => () => {
        useAuthStore.setState({ hasHydrated: true });
      },
    }
  )
);
