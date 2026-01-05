/**
 * @file useBLEStore.ts
 * @description BLE durumu için Zustand store
 * @author Health Wearable Team
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ActivityData } from '../types/ble.types';

interface BLEState {
  isConnected: boolean;
  deviceId: string | null;
  deviceName: string | null;
  currentHeartRate: number;
  lastUpdate: string | null;
  fallAlertActive: boolean;
  activityData: ActivityData;
  batteryLevel: number | null;

  // Actions
  setConnected: (deviceId: string, deviceName: string) => void;
  setDisconnected: () => void;
  updateHeartRate: (heartRate: number, timestamp: string) => void;
  updateBatteryLevel: (level: number) => void;
  triggerFallAlert: () => void;
  dismissFallAlert: () => void;
  updateActivity: (data: ActivityData) => void;
  reset: () => void;
}

export const useBLEStore = create<BLEState>()(
  devtools(
    (set) => ({
      isConnected: false,
      deviceId: null,
      deviceName: null,
      currentHeartRate: 0,
      lastUpdate: null,
      fallAlertActive: false,
      activityData: {
        steps: 0,
        inactiveMinutes: 0,
        isInactive: false,
      },
      batteryLevel: null,

      setConnected: (deviceId, deviceName) =>
        set({ isConnected: true, deviceId, deviceName }),
      
      setDisconnected: () =>
        set({ isConnected: false, deviceId: null, deviceName: null, batteryLevel: null }),

      updateHeartRate: (heartRate, timestamp) =>
        set({ currentHeartRate: heartRate, lastUpdate: timestamp }),

      updateBatteryLevel: (level) => set({ batteryLevel: level }),

      triggerFallAlert: () => set({ fallAlertActive: true }),
      
      dismissFallAlert: () => set({ fallAlertActive: false }),

      updateActivity: (data) => set({ activityData: data }),

      reset: () =>
        set({
          isConnected: false,
          deviceId: null,
          deviceName: null,
          currentHeartRate: 0,
          lastUpdate: null,
          fallAlertActive: false,
          activityData: { steps: 0, inactiveMinutes: 0, isInactive: false },
          batteryLevel: null,
        }),
    }),
    { name: 'BLEStore' }
  )
);


