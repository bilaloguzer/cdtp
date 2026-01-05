/**
 * @file useHealthStore.ts
 * @description Sağlık verileri için Zustand store
 * @author Health Wearable Team
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { HeartRateRecord } from '../types/health.types';
import { databaseService } from '../services/DatabaseService';

interface HealthState {
  heartRateHistory: HeartRateRecord[];
  isLoading: boolean;
  error: string | null;

  // Actions
  addHeartRateData: (data: HeartRateRecord) => void;
  loadHistory: (daysBack?: number) => Promise<void>;
  clearHistory: () => void;
}

export const useHealthStore = create<HealthState>()(
  devtools(
    (set, get) => ({
      heartRateHistory: [],
      isLoading: false,
      error: null,

      addHeartRateData: (data) => {
        set((state) => ({
          heartRateHistory: [data, ...state.heartRateHistory].slice(0, 1000),
        }));
      },

      loadHistory: async (daysBack = 7) => {
        set({ isLoading: true, error: null });
        try {
          const history = await databaseService.getHeartRateHistory(daysBack);
          set({ heartRateHistory: history, isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },

      clearHistory: () => {
        databaseService.clearAllData();
        set({ heartRateHistory: [] });
      },
    }),
    { name: 'HealthStore' }
  )
);


