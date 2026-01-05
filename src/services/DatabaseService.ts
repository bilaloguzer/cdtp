/**
 * @file DatabaseService.ts
 * @description Veri saklama servisi (AsyncStorage)
 * @author Health Wearable Team
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { HeartRateRecord, Statistics } from '../types/health.types';

const HEART_RATE_KEY = '@heart_rate_history';

class DatabaseService {
  async saveHeartRateData(data: HeartRateRecord): Promise<void> {
    try {
      const history = await this.getHeartRateHistory(0); // Get all
      const newHistory = [data, ...history].slice(0, 1000); // Keep last 1000
      await AsyncStorage.setItem(HEART_RATE_KEY, JSON.stringify(newHistory));
    } catch (e) {
      console.error('Error saving heart rate data', e);
    }
  }

  async getHeartRateHistory(daysBack: number = 7): Promise<HeartRateRecord[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(HEART_RATE_KEY);
      if (jsonValue != null) {
        let data: HeartRateRecord[] = JSON.parse(jsonValue);
        if (daysBack > 0) {
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - daysBack);
            data = data.filter(record => new Date(record.timestamp) >= cutoffDate);
        }
        return data;
      }
      return [];
    } catch (e) {
      console.error('Error reading heart rate data', e);
      return [];
    }
  }

  async calculateStats(daysBack: number = 1): Promise<Statistics | null> {
    const data = await this.getHeartRateHistory(daysBack);
    if (data.length === 0) return null;

    const rates = data.map(d => d.heartRate);
    const sum = rates.reduce((a, b) => a + b, 0);
    const avg = sum / rates.length;
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const abnormalCount = data.filter(d => d.status !== 'normal').length;

    return {
      average: Math.round(avg),
      min,
      max,
      abnormalCount,
    };
  }

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(HEART_RATE_KEY);
    } catch (e) {
      console.error('Error clearing data', e);
    }
  }
}

export const databaseService = new DatabaseService();


