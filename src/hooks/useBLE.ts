/**
 * @file useBLE.ts
 * @description BLE işlemlerini yöneten custom hook
 * @author Health Wearable Team
 */

import { useState, useEffect, useCallback } from 'react';
import { Device } from 'react-native-ble-plx';
import { bleService } from '../services/BLEService';
import { useBLEStore } from '../store/useBLEStore';
import { ScannedDevice } from '../types/ble.types';

export const useBLE = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [discoveredDevices, setDiscoveredDevices] = useState<ScannedDevice[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);

  const {
    isConnected,
    setConnected,
    setDisconnected,
    updateHeartRate,
    triggerFallAlert,
    updateActivity,
    updateBatteryLevel,
  } = useBLEStore();

  const startScanning = useCallback(async () => {
    setIsScanning(true);
    setDiscoveredDevices([]);

    try {
      const hasPermission = await bleService.requestPermissions();
      if (!hasPermission) {
        console.warn('Bluetooth permissions denied');
        setIsScanning(false);
        return;
      }

      await bleService.startScan((device) => {
        setDiscoveredDevices((prev) => {
          const exists = prev.find((d) => d.id === device.id);
          if (!exists) {
            return [...prev, { id: device.id, name: device.name, rssi: device.rssi, device }];
          }
          return prev;
        });
      });
    } catch (error) {
      console.error('Scanning failed', error);
    } finally {
      setIsScanning(false);
    }
  }, []);

  const connectToDevice = useCallback(async (deviceId: string) => {
    setIsConnecting(true);
    try {
      const device = await bleService.connectToDevice(deviceId);
      setConnected(device.id, device.name || 'Unknown Device');

      // Subscribe to notifications
      await bleService.subscribeToHeartRate((hr, timestamp) => {
        updateHeartRate(hr, timestamp.toISOString());
      });

      await bleService.subscribeToFallDetection((isFall) => {
        if (isFall) triggerFallAlert();
      });

      await bleService.subscribeToActivity((data) => {
        updateActivity(data);
      });

      // Subscribe to Battery
      await bleService.subscribeToBatteryLevel((level) => {
        updateBatteryLevel(level);
      });

      // Setup disconnect listener
      bleService.onDeviceDisconnected(() => {
        setDisconnected();
        // Optional: Auto reconnect logic could go here
      });

    } catch (error) {
      console.error('Connection failed', error);
      // Show error toast/alert
    } finally {
      setIsConnecting(false);
    }
  }, [setConnected, updateHeartRate, triggerFallAlert, updateActivity, setDisconnected]);

  const disconnect = useCallback(async () => {
    await bleService.disconnect();
    setDisconnected();
  }, [setDisconnected]);

  return {
    isScanning,
    discoveredDevices,
    isConnecting,
    isConnected,
    startScanning,
    connectToDevice,
    disconnect,
  };
};


