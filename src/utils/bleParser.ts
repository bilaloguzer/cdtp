/**
 * @file bleParser.ts
 * @description BLE veri ayrıştırma yardımcı fonksiyonları
 * @author Health Wearable Team
 */

import { Buffer } from 'buffer';
import { ActivityData } from '../types/ble.types';

export const parseHeartRate = (base64Value: string): number => {
  if (!base64Value) return 0;
  try {
    const buffer = Buffer.from(base64Value, 'base64');
    if (buffer.length > 0) {
      return buffer.readUInt8(0);
    }
  } catch (e) {
    console.warn('HeartRate parse error:', e);
  }
  return 0;
};

export const parseFallDetection = (base64Value: string): boolean => {
  if (!base64Value) return false;
  try {
    const buffer = Buffer.from(base64Value, 'base64');
    if (buffer.length > 0) {
      return buffer.readUInt8(0) === 1;
    }
  } catch (e) {
    console.warn('FallDetection parse error:', e);
  }
  return false;
};

export const parseActivityData = (base64Value: string): ActivityData => {
  const defaultData = {
    steps: 0,
    inactiveMinutes: 0,
    isInactive: false,
  };

  if (!base64Value) return defaultData;

  try {
    const buffer = Buffer.from(base64Value, 'base64');
    // 5 byte (steps: uint16, inactiveMin: uint16, isInactive: uint8)
    if (buffer.length >= 5) {
      const steps = buffer.readUInt16LE(0);
      const inactiveMinutes = buffer.readUInt16LE(2);
      const isInactive = buffer.readUInt8(4) === 1;

      return {
        steps,
        inactiveMinutes,
        isInactive,
      };
    }
  } catch (e) {
    console.warn('ActivityData parse error:', e);
  }
  return defaultData;
};


