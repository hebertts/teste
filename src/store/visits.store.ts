import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
    apiCreateVisit,
    apiDeleteVisit,
    apiFetchVisits,
    apiUpdateVisit,
} from '../api/visits';
import { Visit, VisitStatus } from '../types/visit';

interface VisitsState {
  visits: Visit[];
  search: string;
  statusFilter: 'todos' | VisitStatus;

  addVisit: (visit: Visit, userId: string) => Promise<void>;
  updateVisit: (id: string, patch: Partial<Visit>, userId: string) => Promise<void>;
  removeVisit: (id: string, userId: string) => Promise<void>;
  loadVisits: (userId: string) => Promise<void>;
  clearVisits: () => void;

  setSearch: (value: string) => void;
  setStatusFilter: (value: 'todos' | VisitStatus) => void;

  getVisitById: (id: string) => Visit | undefined;
}

export const useVisitsStore = create<VisitsState>()(
  persist(
    (set, get) => ({
      visits: [],
      search: '',
      statusFilter: 'todos',

      addVisit: async (visit, userId) => {
        await apiCreateVisit(userId, visit);
        set((state) => ({ visits: [visit, ...state.visits] }));
      },

      updateVisit: async (id, patch, userId) => {
        await apiUpdateVisit(userId, id, patch);
        set((state) => ({
          visits: state.visits.map((visit) =>
            visit.id === id ? { ...visit, ...patch } : visit
          ),
        }));
      },

      removeVisit: async (id, userId) => {
        await apiDeleteVisit(userId, id);
        set((state) => ({
          visits: state.visits.filter((visit) => visit.id !== id),
        }));
      },

      loadVisits: async (userId) => {
        const remoteVisits = await apiFetchVisits(userId);
        set({ visits: remoteVisits });
      },

      clearVisits: () => set({ visits: [], search: '', statusFilter: 'todos' }),

      setSearch: (value) => set({ search: value }),

      setStatusFilter: (value) => set({ statusFilter: value }),

      getVisitById: (id) => get().visits.find((visit) => visit.id === id),
    }),
    {
      name: 'visits-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ visits: state.visits }),
    }
  )
);
