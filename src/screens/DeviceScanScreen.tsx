/**
 * @file DeviceScanScreen.tsx
 * @description BLE cihaz tarama ekranı - Notion Style
 * @author Health Wearable Team
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useBLE } from '../hooks/useBLE';
import { DeviceCard } from '../components/device/DeviceCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';

export const DeviceScanScreen = () => {
  const navigation = useNavigation();
  const { t } = useLanguage();
  const { colors } = useTheme();
  
  // ... (useBLE hooks)
  const {
    isScanning,
    discoveredDevices,
    isConnecting,
    isConnected,
    startScanning,
    connectToDevice,
  } = useBLE();

  useEffect(() => {
    startScanning();
  }, [startScanning]);

  useEffect(() => {
    if (isConnected) {
      navigation.goBack();
    }
  }, [isConnected, navigation]);

  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.headerBlock}>
        <View style={styles.pageIcon}>
          <Text style={{ fontSize: 32 }}>📡</Text>
        </View>
        <Text style={styles.pageTitle}>{t('scan.pageTitle')}</Text>
        <Text style={styles.pageSubtitle}>{t('scan.subtitle')}</Text>
      </View>

      {isConnecting && (
        <View style={styles.connectingOverlay}>
          <LoadingSpinner />
          <Text style={styles.connectingText}>{t('scan.connecting')}</Text>
        </View>
      )}

      <FlatList
        data={discoveredDevices}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DeviceCard
            device={item}
            onConnect={connectToDevice}
            disabled={isConnecting}
          />
        )}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={isScanning} onRefresh={startScanning} colors={[colors.text]} />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            {isScanning ? (
              <LoadingSpinner />
            ) : (
              <View style={styles.emptyState}>
                <Icon name="bluetooth-off" size={40} color={colors.textLight} />
                <Text style={styles.emptyText}>{t('scan.noDevices')}</Text>
                <Button 
                  title={t('scan.scanAgain')} 
                  onPress={startScanning} 
                  variant="outline"
                  style={{ marginTop: 16, borderColor: colors.border }}
                  textStyle={{ color: colors.text }}
                />
              </View>
            )}
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      {!isScanning && discoveredDevices.length > 0 && (
        <View style={styles.footer}>
          <Button 
            title={t('scan.rescan')} 
            onPress={startScanning} 
            variant="outline" 
            style={{ borderColor: colors.border }}
            textStyle={{ color: colors.text }}
          />
        </View>
      )}
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 16,
  },
  headerBlock: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  pageIcon: {
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  pageSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textLight,
    fontSize: 14,
    marginTop: 8,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  connectingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.9)', // Could make this dynamic too
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  connectingText: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
});
