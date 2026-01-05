/**
 * @file ble.types.ts
 * @description BLE ile ilgili tip tanımları
 * @author Health Wearable Team
 */

import { Device } from 'react-native-ble-plx';

export interface ScannedDevice {
  id: string;
  name: string | null;
  rssi: number | null;
  device: Device;
}

export interface ActivityData {
  steps: number;
  inactiveMinutes: number;
  isInactive: boolean;
}

export interface ThresholdSettings {
  minHeartRate: number;
  maxHeartRate: number;
  inactivityThreshold: number;
  fallSensitivity: number;
}


