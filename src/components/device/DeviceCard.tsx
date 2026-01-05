/**
 * @file DeviceCard.tsx
 * @description Bulunan BLE cihaz kartı
 * @author Health Wearable Team
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ScannedDevice } from '../../types/ble.types';
import { useLanguage } from '../../hooks/useLanguage';
import { useTheme } from '../../hooks/useTheme';

interface DeviceCardProps {
  device: ScannedDevice;
  onConnect: (id: string) => void;
  disabled?: boolean;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ device, onConnect, disabled }) => {
  const { t } = useLanguage();
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => onConnect(device.id)}
      disabled={disabled}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
        <Icon name="bluetooth" size={20} color={colors.text} />
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.name, { color: colors.text }]}>{device.name || t('scan.unnamedDevice')}</Text>
        <Text style={[styles.id, { color: colors.textLight }]}>{device.id}</Text>
        <Text style={[styles.rssi, { color: colors.textLight }]}>{t('device.rssi')}: {device.rssi}</Text>
      </View>
      <Icon name="chevron-right" size={20} color={colors.textLight} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 4,
    borderWidth: 1,
    shadowColor: 'rgba(15, 15, 15, 0.1)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  id: {
    fontSize: 10,
    marginTop: 2,
    fontFamily: 'System', 
  },
  rssi: {
    fontSize: 10,
    marginTop: 2,
  },
});


