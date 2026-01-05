/**
 * @file HomeScreen.tsx
 * @description Ana ekran - Notion Aesthetic Style
 * @author Health Wearable Team
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../types/navigation.types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Colors } from '../constants/colors'; // Restore Colors import
import { useBLEStore } from '../store/useBLEStore';
import { useHealthData } from '../hooks/useHealthData';
import { smsService } from '../services/SMSService';
import { useSettingsStore } from '../store/useSettingsStore';
import { useLanguage } from '../hooks/useLanguage';
import { calculateStressLevel } from '../utils/stressUtils';
import { useTheme } from '../hooks/useTheme';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

export const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { isConnected, deviceName, currentHeartRate, activityData, batteryLevel } = useBLEStore();
  const { emergencyContact, thresholds } = useSettingsStore(); // Need thresholds for MaxHR
  const { t } = useLanguage();
  const { colors } = useTheme();
  
  const stressLevel = calculateStressLevel(currentHeartRate, thresholds.maxHeartRate);

  // Initialize health data monitoring
  useHealthData();

  const handleEmergency = async () => {
    if (!emergencyContact) {
      Alert.alert(t('home.emergencyErrorTitle'), t('home.emergencyNoContact'));
      return;
    }

    Alert.alert(
      t('home.emergencyConfirmTitle'),
      t('home.emergencyConfirmMsg'),
      [
        { text: t('home.cancel'), style: 'cancel' },
        {
          text: t('home.send'),
          style: 'destructive',
          onPress: async () => {
            const success = await smsService.sendEmergencySMS(emergencyContact.phone);
            if (success) {
              Alert.alert(t('home.emergencySuccessTitle'), t('home.emergencySuccessMsg'));
            } else {
              Alert.alert(t('home.emergencyErrorTitle'), t('home.emergencyErrorMsg'));
            }
          },
        },
      ]
    );
  };

  const styles = getStyles(colors);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Cover Image Placeholder */}
      <View style={styles.coverImage}>
        <Icon name="image-filter-hdr" size={40} color="rgba(255,255,255,0.5)" />
      </View>

      <View style={styles.content}>
        {/* Page Icon & Title */}
        <View style={styles.headerBlock}>
          <View style={styles.pageIcon}>
            <Text style={{ fontSize: 42 }}>❤️</Text>
          </View>
          <Text style={styles.pageTitle}>{t('home.pageTitle')}</Text>
        </View>

        {/* Connection Callout */}
        <View style={[styles.callout, isConnected ? styles.calloutSuccess : styles.calloutWarning]}>
          <Icon 
            name={isConnected ? "check-circle-outline" : "alert-circle-outline"} 
            size={20} 
            color={colors.text} 
            style={{ marginRight: 8 }}
          />
          <View style={{flex: 1}}>
            <Text style={styles.calloutText}>
              {isConnected ? t('home.connectedTo', { name: deviceName || '' }) : t('home.noDevice')}
            </Text>
            {/* Battery Indicator */}
            {isConnected && batteryLevel !== null && (
               <Text style={[styles.calloutText, { fontSize: 12, opacity: 0.8 }]}>
                 🔋 {batteryLevel}%
               </Text>
            )}
          </View>

          {!isConnected && (
            <Button 
              title={t('home.connect')} 
              onPress={() => navigation.navigate('DeviceScan')} 
              variant="outline"
              style={styles.smallBtn}
              textStyle={{ fontSize: 12, color: colors.text }}
            />
          )}
        </View>

        <Text style={styles.sectionTitle}>{t('home.vitals')}</Text>

        {/* Heart Rate Block */}
        <Card style={styles.mainCard}>
          <View style={styles.cardHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="heart-pulse" size={18} color={colors.secondary} />
              <Text style={styles.cardLabel}>{t('home.heartRate')}</Text>
            </View>
            <Text style={styles.timestamp}>{t('home.justNow')}</Text>
          </View>
          
          <View style={styles.hrContent}>
            <Text style={styles.hrValue}>
              {currentHeartRate > 0 ? currentHeartRate : '--'}
            </Text>
            <Text style={styles.hrUnit}>{t('home.bpm')}</Text>
          </View>
          
          <View style={styles.tagContainer}>
            <View style={[styles.tag, { backgroundColor: currentHeartRate > thresholds.maxHeartRate ? '#FFE2DD' : '#E3E2E0' }]}>
              <Text style={[styles.tagText, { color: currentHeartRate > thresholds.maxHeartRate ? '#EB5757' : '#37352F' }]}>
                {currentHeartRate > thresholds.maxHeartRate ? t('home.high') : (currentHeartRate < thresholds.minHeartRate ? t('home.low') : t('home.normal'))}
              </Text>
            </View>
          </View>
        </Card>

        {/* Stress & Activity Grid */}
        <Text style={styles.sectionTitle}>{t('home.dailyActivity')}</Text>

        <View style={styles.grid}>
          <Card style={styles.gridCard}>
            <Icon name="brain" size={24} color={colors.accentPurple} style={{ marginBottom: 8 }} />
            <Text style={styles.gridValue}>{t(`home.stress.${stressLevel.toLowerCase()}`)}</Text>
            <Text style={styles.gridLabel}>{t('home.stressLevel')}</Text>
          </Card>
          
          <Card style={styles.gridCard}>
            <Icon name="shoe-print" size={24} color={colors.text} style={{ marginBottom: 8 }} />
            <Text style={styles.gridValue}>{activityData.steps}</Text>
            <Text style={styles.gridLabel}>{t('home.steps')}</Text>
          </Card>
        </View>

        <View style={styles.grid}>
          <Card style={styles.gridCard}>
            <Icon name="clock-outline" size={24} color={colors.text} style={{ marginBottom: 8 }} />
            <Text style={styles.gridValue}>{activityData.inactiveMinutes}m</Text>
            <Text style={styles.gridLabel}>{t('home.inactive')}</Text>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>{t('home.actions')}</Text>

        <Button
          title={t('home.sosEmergency')}
          onPress={() => handleEmergency()} 
          variant="danger"
          style={styles.sosButton}
          textStyle={{ fontWeight: 'bold' }}
        />
      </View>
    </ScrollView>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  coverImage: {
    height: 120,
    backgroundColor: '#E3E2E0', // Notion Default Cover Color (Gray)
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerBlock: {
    marginTop: -30,
    marginBottom: 24,
  },
  pageIcon: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'System', 
  },
  callout: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 4,
    backgroundColor: colors.card, // Adapted for theme
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  calloutSuccess: {
    backgroundColor: colors.card, // Keep neutral but rely on icon/text
    borderColor: colors.success,
  },
  calloutWarning: {
    backgroundColor: colors.card,
    borderColor: colors.warning,
  },
  calloutText: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  smallBtn: {
    marginVertical: 0,
    paddingVertical: 4,
    paddingHorizontal: 8,
    height: 30,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  mainCard: {
    padding: 16,
    marginBottom: 24,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textLight,
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  timestamp: {
    fontSize: 12,
    color: colors.textLight,
  },
  hrContent: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  hrValue: {
    fontSize: 42,
    fontWeight: '600',
    color: colors.text,
  },
  hrUnit: {
    fontSize: 16,
    color: colors.textLight,
    marginLeft: 8,
  },
  tagContainer: {
    flexDirection: 'row',
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  gridCard: {
    flex: 1,
    padding: 16,
    marginBottom: 0,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
  gridValue: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  gridLabel: {
    fontSize: 14,
    color: colors.textLight,
  },
  sosButton: {
    backgroundColor: '#FFE2DD',
    borderWidth: 1,
    borderColor: '#EB5757',
  },
});
