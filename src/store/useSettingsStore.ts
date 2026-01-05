/**
 * @file useSettingsStore.ts
 * @description Ayarlar için kalıcı Zustand store
 * @author Health Wearable Team
 */

import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThresholdSettings } from '../types/ble.types';
import { EmergencyContact } from '../types/health.types';
import { DEFAULT_THRESHOLDS } from '../constants/thresholds';
import { Language } from '../constants/translations';

interface NotificationsSettings {
  enabled: boolean;
  sound: boolean;
  vibration: boolean;
}

interface NightModeSettings {
  enabled: boolean;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
}

interface SettingsState {
  language: Language;
  thresholds: ThresholdSettings;
  emergencyContact: EmergencyContact | null;
  notifications: NotificationsSettings;
  nightMode: NightModeSettings;

  // Actions
  setLanguage: (lang: Language) => void;
  updateThresholds: (thresholds: Partial<ThresholdSettings>) => void;
  setEmergencyContact: (contact: EmergencyContact) => void;
  updateNotifications: (settings: Partial<NotificationsSettings>) => void;
  updateNightMode: (settings: Partial<NightModeSettings>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  devtools(
    persist(
      (set) => ({
        language: 'en', // Default to English
        thresholds: DEFAULT_THRESHOLDS,
        emergencyContact: null,
        notifications: {
          enabled: true,
          sound: true,
          vibration: true,
        },
        nightMode: {
          enabled: false,
          startTime: '22:00',
          endTime: '07:00',
        },

        setLanguage: (lang) => set({ language: lang }),

        updateThresholds: (newThresholds) =>
          set((state) => ({
            thresholds: { ...state.thresholds, ...newThresholds },
          })),

        setEmergencyContact: (contact) =>
          set({ emergencyContact: contact }),

        updateNotifications: (newSettings) =>
          set((state) => ({
            notifications: { ...state.notifications, ...newSettings },
          })),

        updateNightMode: (newSettings) =>
          set((state) => ({
            nightMode: { ...state.nightMode, ...newSettings },
          })),
      }),
      {
        name: 'settings-storage',
        storage: createJSONStorage(() => AsyncStorage),
      }
    ),
    { name: 'SettingsStore' }
  )
);


