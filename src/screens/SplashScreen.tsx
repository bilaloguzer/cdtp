/**
 * @file SplashScreen.tsx
 * @description Uygulama açılış ekranı
 * @author Health Wearable Team
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation.types';
import { Colors } from '../constants/colors';
import { bleService } from '../services/BLEService';
import { smsService } from '../services/SMSService';

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

export const SplashScreen = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    const init = async () => {
      // İzinleri kontrol et
      await bleService.requestPermissions();
      await smsService.requestPermission();

      // 2 saniye bekle ve yönlendir
      setTimeout(() => {
        navigation.replace('Main');
      }, 2000);
    };

    init();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>Health</Text>
        <Text style={styles.logoSubText}>Wearable</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Yükleniyor...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
  },
  logoSubText: {
    fontSize: 24,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
  },
  footerText: {
    color: 'white',
    fontSize: 16,
  },
});


