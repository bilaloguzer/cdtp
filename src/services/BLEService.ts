/**
 * @file BLEService.ts
 * @description Bluetooth Low Energy servisi
 * @author Health Wearable Team
 */

import { BleManager, Device, BleError, Characteristic } from 'react-native-ble-plx';
import { PermissionsAndroid, Platform } from 'react-native';
import { SERVICE_UUID, HEART_RATE_CHAR_UUID, FALL_DETECTION_CHAR_UUID, ACTIVITY_CHAR_UUID, SETTINGS_CHAR_UUID, DEVICE_NAME_PREFIX, BATTERY_SERVICE_UUID, BATTERY_LEVEL_CHAR_UUID } from '../constants/bleConstants';
import { parseHeartRate, parseFallDetection, parseActivityData } from '../utils/bleParser';
import { ActivityData, ThresholdSettings } from '../types/ble.types';
import { Buffer } from 'buffer';

class BLEService {
  private manager: BleManager;
  private connectedDevice: Device | null = null;

  constructor() {
    this.manager = new BleManager();
  }

  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      if (Platform.Version >= 31) {
        const result = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);
        return (
          result['android.permission.BLUETOOTH_SCAN'] === PermissionsAndroid.RESULTS.GRANTED &&
          result['android.permission.BLUETOOTH_CONNECT'] === PermissionsAndroid.RESULTS.GRANTED &&
          result['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED
        );
      } else {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
    }
    return true;
  }

  startScan(onDeviceFound: (device: Device) => void, durationMs: number = 10000): Promise<void> {
    return new Promise((resolve) => {
      this.manager.startDeviceScan(null, null, (error, device) => {
        if (error) {
          console.error(error);
          // Handle error appropriately
          return;
        }
        if (device && device.name) {
          onDeviceFound(device);
        }
      });

      setTimeout(() => {
        this.manager.stopDeviceScan();
        resolve();
      }, durationMs);
    });
  }

  async connectToDevice(deviceId: string): Promise<Device> {
    try {
      const device = await this.manager.connectToDevice(deviceId);
      this.connectedDevice = await device.discoverAllServicesAndCharacteristics();
      return this.connectedDevice;
    } catch (error) {
      console.error('Connection error:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.connectedDevice) {
      await this.manager.cancelDeviceConnection(this.connectedDevice.id);
      this.connectedDevice = null;
    }
  }

  async subscribeToHeartRate(callback: (heartRate: number, timestamp: Date) => void): Promise<void> {
    if (!this.connectedDevice) return;
    
    this.connectedDevice.monitorCharacteristicForService(
      SERVICE_UUID,
      HEART_RATE_CHAR_UUID,
      (error: BleError | null, characteristic: Characteristic | null) => {
        if (error) {
          // Check if error is simply "Operation was cancelled" which happens on manual disconnect
          if (error.errorCode === 2 || error.message?.includes('cancelled')) {
            console.log('Heart Rate monitoring cancelled');
            return;
          }
          console.error('Heart Rate Monitor Error:', error);
          return;
        }
        if (characteristic?.value) {
          const heartRate = parseHeartRate(characteristic.value);
          callback(heartRate, new Date());
        }
      }
    );
  }

  async subscribeToFallDetection(callback: (fallDetected: boolean) => void): Promise<void> {
    if (!this.connectedDevice) return;

    this.connectedDevice.monitorCharacteristicForService(
      SERVICE_UUID,
      FALL_DETECTION_CHAR_UUID,
      (error: BleError | null, characteristic: Characteristic | null) => {
        if (error) {
           // Check if error is simply "Operation was cancelled"
           if (error.errorCode === 2 || error.message?.includes('cancelled')) {
            console.log('Fall Detection monitoring cancelled');
            return;
          }
          console.warn('Fall Detection Monitor Error (ignoring if service not found):', error.message);
          return;
        }
        if (characteristic?.value) {
          const isFall = parseFallDetection(characteristic.value);
          if (isFall) {
            callback(true);
          }
        }
      }
    );
  }

  async subscribeToActivity(callback: (data: ActivityData) => void): Promise<void> {
    if (!this.connectedDevice) return;

    this.connectedDevice.monitorCharacteristicForService(
      SERVICE_UUID,
      ACTIVITY_CHAR_UUID,
      (error: BleError | null, characteristic: Characteristic | null) => {
        if (error) {
           // Check if error is simply "Operation was cancelled"
           if (error.errorCode === 2 || error.message?.includes('cancelled')) {
            console.log('Activity monitoring cancelled');
            return;
          }
          console.warn('Activity Monitor Error (ignoring if service not found):', error.message);
          return;
        }
        if (characteristic?.value) {
          try {
            const data = parseActivityData(characteristic.value);
            callback(data);
          } catch (e) {
            console.error('Error processing activity data:', e);
          }
        }
      }
    );
  }

  async subscribeToBatteryLevel(callback: (level: number) => void): Promise<void> {
    if (!this.connectedDevice) return;

    try {
      this.connectedDevice.monitorCharacteristicForService(
        BATTERY_SERVICE_UUID,
        BATTERY_LEVEL_CHAR_UUID,
        (error: BleError | null, characteristic: Characteristic | null) => {
          if (error) {
             // Check if error is simply "Operation was cancelled"
             if (error.errorCode === 2 || error.message?.includes('cancelled')) {
              console.log('Battery monitoring cancelled');
              return;
            }
            console.warn('Battery Monitor Error (ignoring if service not found):', error.message);
            return;
          }
          if (characteristic?.value) {
            const buffer = Buffer.from(characteristic.value, 'base64');
            if (buffer.length > 0) {
              const level = buffer.readUInt8(0);
              callback(level);
            }
          }
        }
      );
    } catch (e) {
      console.warn('Battery service not supported on this device');
    }
  }

  async sendThresholds(thresholds: ThresholdSettings): Promise<void> {
    if (!this.connectedDevice) return;

    // Create a buffer to send: minHR(1) + maxHR(1) + inactivity(1) + sensitivity(1)
    // Note: Adjust buffer size and types according to actual firmware expectation.
    // Assuming all fit in uint8 for simplicity based on description, but activity threshold might be uint16 if minutes > 255?
    // Spec says: "inactivity threshold (slider: 15-60 min)", so uint8 is fine.
    const buffer = Buffer.alloc(4);
    buffer.writeUInt8(thresholds.minHeartRate, 0);
    buffer.writeUInt8(thresholds.maxHeartRate, 1);
    buffer.writeUInt8(thresholds.inactivityThreshold, 2);
    buffer.writeUInt8(thresholds.fallSensitivity, 3);

    const base64Data = buffer.toString('base64');

    await this.connectedDevice.writeCharacteristicWithResponseForService(
      SERVICE_UUID,
      SETTINGS_CHAR_UUID,
      base64Data
    );
  }

  isConnected(): boolean {
    return !!this.connectedDevice;
  }

  onDeviceDisconnected(callback: () => void): void {
    if (this.connectedDevice) {
      this.manager.onDeviceDisconnected(this.connectedDevice.id, () => {
        this.connectedDevice = null;
        callback();
      });
    }
  }
}

export const bleService = new BLEService();


