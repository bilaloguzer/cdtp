/**
 * @file dataUtils.ts
 * @description Utility functions for data aggregation and statistics
 */

import { HeartRateRecord } from '../types/health.types';

export interface AggregatedData {
  label: string;
  avg: number;
  min: number;
  max: number;
  count: number;
  timestamp: number; // Start of the period
}

/**
 * Aggregates heart rate data based on a time window (days)
 * @param data Raw HeartRateRecord array
 * @param days Time range in days (1 = 24h, 7 = week, etc.)
 */
export const aggregateHeartRateData = (data: HeartRateRecord[], days: number): AggregatedData[] => {
  if (!data || data.length === 0) return [];

  const now = Date.now();
  const startTime = now - days * 24 * 60 * 60 * 1000;
  
  // Filter data within range
  const filteredData = data.filter(d => new Date(d.timestamp).getTime() >= startTime);

  if (filteredData.length === 0) return [];

  // Determine grouping interval
  // If <= 1 day, group by Hour
  // If > 1 day, group by Day
  const isHourly = days <= 1;

  const groups: { [key: string]: number[] } = {};

  filteredData.forEach(record => {
    const date = new Date(record.timestamp);
    let key: string;

    if (isHourly) {
      // Key: "YYYY-MM-DD HH:00"
      // We can use the hour timestamp as key
      const hourStart = new Date(date);
      hourStart.setMinutes(0, 0, 0);
      key = hourStart.getTime().toString();
    } else {
      // Key: "YYYY-MM-DD"
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      key = dayStart.getTime().toString();
    }

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(record.heartRate);
  });

  // Convert groups to array
  const aggregated: AggregatedData[] = Object.keys(groups).map(key => {
    const values = groups[key];
    const timestamp = parseInt(key);
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = Math.round(sum / values.length);
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    // Format label
    const dateObj = new Date(timestamp);
    let label = '';
    if (isHourly) {
      // "14:00"
      label = `${dateObj.getHours().toString().padStart(2, '0')}:00`;
    } else {
      // "Mon" or "15/12"
      // Simple Day/Month format
      label = `${dateObj.getDate()}/${dateObj.getMonth() + 1}`;
    }

    return {
      label,
      avg,
      min,
      max,
      count: values.length,
      timestamp
    };
  });

  // Sort by time
  return aggregated.sort((a, b) => a.timestamp - b.timestamp);
};

export const getStatistics = (data: HeartRateRecord[]) => {
  if (data.length === 0) return { avg: 0, min: 0, max: 0, total: 0 };
  
  const values = data.map(d => d.heartRate);
  const sum = values.reduce((a, b) => a + b, 0);
  
  return {
    avg: Math.round(sum / values.length),
    min: Math.min(...values),
    max: Math.max(...values),
    total: values.length
  };
};


