/**
 * @file health.types.ts
 * @description Sağlık verileri ile ilgili tip tanımları
 * @author Health Wearable Team
 */

export type HeartRateStatus = 'normal' | 'high' | 'low';

export interface HeartRateRecord {
  id: string;
  heartRate: number;
  timestamp: string;
  status: HeartRateStatus;
}

export interface Statistics {
  average: number;
  min: number;
  max: number;
  abnormalCount: number;
}

export interface EmergencyContact {
  name: string;
  phone: string;
}


