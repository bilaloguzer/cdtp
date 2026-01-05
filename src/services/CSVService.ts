/**
 * @file CSVService.ts
 * @description Export health data to CSV
 */

import { PermissionsAndroid, Platform } from 'react-native';
// Note: react-native-fs or expo-file-system would be ideal here.
// Since we don't have those installed in package.json yet, 
// we'll assume we can share the string content directly via Share API or log it for now.
// Ideally user should install react-native-share or similar.
import { Share } from 'react-native';
import { HeartRateRecord } from '../types/health.types';
import { formatDateTime } from '../utils/dateFormatter';

export const exportHeartRateToCSV = async (data: HeartRateRecord[]) => {
  try {
    // 1. Convert data to CSV string
    const header = 'Date,Time,Heart Rate (BPM),Status\n';
    const rows = data.map(record => {
      const date = new Date(record.timestamp);
      const dateStr = date.toLocaleDateString();
      const timeStr = date.toLocaleTimeString();
      return `${dateStr},${timeStr},${record.heartRate},${record.status}`;
    }).join('\n');

    const csvContent = header + rows;

    // 2. Share the file content directly (simplest cross-platform way without FS)
    await Share.share({
      message: csvContent,
      title: 'Health Data Export',
      // On iOS, we can share as a file if we write it first, but message works for text copy
    });

  } catch (error) {
    console.error('Error exporting CSV:', error);
    throw error;
  }
};


