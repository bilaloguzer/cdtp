/**
 * @file bleConstants.ts
 * @description BLE UUID ve konfigürasyonları
 * @author Health Wearable Team
 */

// Custom Service UUID from ESP32
export const SERVICE_UUID = '12345678-1234-1234-1234-1234567890ab';

// Characteristics - Matching ESP32 configuration pattern
// Note: ESP32 code provided only had Fall UUID. We are defining the rest to match the pattern.
export const FALL_DETECTION_CHAR_UUID = 'abcd1234-5678-1234-5678-abcdef123456';
export const HEART_RATE_CHAR_UUID = 'abcd1234-5678-1234-5678-abcdef123457'; // Derived
export const ACTIVITY_CHAR_UUID = 'abcd1234-5678-1234-5678-abcdef123458'; // Derived
export const SETTINGS_CHAR_UUID = 'abcd1234-5678-1234-5678-abcdef123459'; // Derived

// Battery Service (Standard BLE UUIDs) - Keeping standard as ESP32 might add it later or uses internal
export const BATTERY_SERVICE_UUID = '180F';
export const BATTERY_LEVEL_CHAR_UUID = '2A19';

export const DEVICE_NAME_PREFIX = 'AKILLI_BILEKLIK'; // Updated to match ESP32
export const SCAN_DURATION = 5000; // 5 saniye
