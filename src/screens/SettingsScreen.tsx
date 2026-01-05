/**
 * @file SettingsScreen.tsx
 * @description Ayarlar ekranı
 * @author Health Wearable Team
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation.types';
import { useSettingsStore } from '../store/useSettingsStore';
import { useTheme } from '../hooks/useTheme'; // Import
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { bleService } from '../services/BLEService';
import { LIMITS } from '../constants/thresholds';
import { useLanguage } from '../hooks/useLanguage';

type SettingsScreenNavigationProp = StackNavigationProp<RootStackParamList>;

export const SettingsScreen = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { t, setLanguage, language } = useLanguage();
  const { colors, isDark } = useTheme(); // Use Theme
  const {
    thresholds,
    notifications,
    emergencyContact,
    nightMode,
    updateThresholds,
    updateNotifications,
    updateNightMode,
  } = useSettingsStore();

  const styles = getStyles(colors); // Theme styles

  // ... (rest of the state and handlers)
  const [minHR, setMinHR] = useState(thresholds.minHeartRate.toString());
  const [maxHR, setMaxHR] = useState(thresholds.maxHeartRate.toString());

  const handleSaveThresholds = async () => {
    const min = parseInt(minHR);
    const max = parseInt(maxHR);

    if (isNaN(min) || isNaN(max)) {
        const { Alert } = require('react-native');
        Alert.alert(t('settings.errorTitle'), t('settings.invalidInput'));
        return;
    }

    const newThresholds = {
      ...thresholds,
      minHeartRate: Math.max(LIMITS.MIN_HEART_RATE_LIMIT, min),
      maxHeartRate: Math.min(LIMITS.MAX_HEART_RATE_LIMIT, max),
    };

    updateThresholds(newThresholds);

    if (bleService.isConnected()) {
      await bleService.sendThresholds(newThresholds);
    }
    
    const { Alert } = require('react-native');
    Alert.alert(t('settings.successTitle'), t('settings.thresholdsSaved'));
  };
  
  // Need to update track colors for switches based on theme if needed, but Switch takes inline colors
  // We can use colors.success or colors.primary

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBlock}>
        <View style={styles.pageIcon}>
          <Text style={{ fontSize: 32 }}>⚙️</Text>
        </View>
        <Text style={styles.headerTitle}>{t('settings.pageTitle')}</Text>
      </View>

      {/* Language */}
      <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>{t('settings.selectLanguage')}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button
              title="English"
              onPress={() => setLanguage('en')}
              variant={language === 'en' ? 'primary' : 'outline'}
              style={styles.langButton}
              textStyle={{ color: language === 'en' ? '#FFF' : colors.text }}
            />
            <Button
              title="Türkçe"
              onPress={() => setLanguage('tr')}
              variant={language === 'tr' ? 'primary' : 'outline'}
              style={styles.langButton}
              textStyle={{ color: language === 'tr' ? '#FFF' : colors.text }}
            />
          </View>
        </View>
      </Card>

      {/* Eşik Değerleri */}
      <Text style={styles.sectionTitle}>{t('settings.healthThresholds')}</Text>
      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>{t('settings.minHeartRate')}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={minHR}
            onChangeText={setMinHR}
            onEndEditing={handleSaveThresholds}
            placeholderTextColor={colors.textLight}
          />
        </View>
            <View style={styles.row}>
              <Text style={styles.label}>{t('settings.maxHeartRate')}</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={maxHR}
                onChangeText={setMaxHR}
                onEndEditing={handleSaveThresholds}
                placeholderTextColor={colors.textLight}
              />
            </View>
            <Button
              title={t('emergencyContact.save')}
              onPress={handleSaveThresholds}
              variant="outline"
              style={{ marginTop: 12, borderColor: colors.border }}
              textStyle={{ color: colors.text }}
            />
          </Card>

      {/* Bildirimler */}
      <Text style={styles.sectionTitle}>{t('settings.notifications')}</Text>
      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>{t('settings.enableNotifications')}</Text>
          <Switch
            value={notifications.enabled}
            onValueChange={(val) => updateNotifications({ enabled: val })}
            trackColor={{ false: colors.border, true: colors.success }}
          />
        </View>
        {notifications.enabled && (
          <>
            <View style={styles.row}>
              <Text style={styles.label}>{t('settings.sound')}</Text>
              <Switch
                value={notifications.sound}
                onValueChange={(val) => updateNotifications({ sound: val })}
                trackColor={{ false: colors.border, true: colors.success }}
              />
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>{t('settings.vibration')}</Text>
              <Switch
                value={notifications.vibration}
                onValueChange={(val) => updateNotifications({ vibration: val })}
                trackColor={{ false: colors.border, true: colors.success }}
              />
            </View>
          </>
        )}
      </Card>

      {/* Acil Durum */}
      <Text style={styles.sectionTitle}>{t('settings.emergency')}</Text>
      <Card>
        <View style={styles.contactRow}>
            <View>
                <Text style={styles.label}>{t('settings.emergencyContact')}</Text>
                <Text style={styles.contactInfo}>
                    {emergencyContact ? `${emergencyContact.name} (${emergencyContact.phone})` : t('settings.notSet')}
                </Text>
            </View>
            <Button 
                title={emergencyContact ? t('settings.edit') : t('settings.add')} 
                onPress={() => navigation.navigate('EmergencyContact')}
                variant="outline"
                style={styles.smallButton}
                textStyle={{ color: colors.text }}
            />
        </View>
      </Card>

      {/* Gece Modu */}
      <Text style={styles.sectionTitle}>{t('settings.nightMode')}</Text>
      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>{t('settings.enableNightMode')}</Text>
          <Switch
            value={nightMode.enabled}
            onValueChange={(val) => updateNightMode({ enabled: val })}
            trackColor={{ false: colors.border, true: colors.success }}
          />
        </View>
        {nightMode.enabled && (
             <Text style={styles.hint}>{t('settings.nightModeHint', { start: nightMode.startTime, end: nightMode.endTime })}</Text>
        )}
      </Card>
      
      <View style={styles.footer}>
          <Text style={styles.version}>{t('settings.appVersion')}</Text>
      </View>
    </ScrollView>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  headerBlock: {
    marginBottom: 24,
  },
  pageIcon: {
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    fontSize: 16,
    color: colors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 8,
    width: 80,
    textAlign: 'center',
    fontSize: 16,
    color: colors.text,
  },
  contactRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
  },
  contactInfo: {
      fontSize: 14,
      color: colors.textLight,
      marginTop: 4,
  },
  smallButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderColor: colors.border,
  },
  langButton: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    minWidth: 80,
    borderColor: colors.border,
  },
  hint: {
      fontSize: 12,
      color: colors.textLight,
      marginTop: 8,
      fontStyle: 'italic',
  },
  footer: {
      alignItems: 'center',
      marginVertical: 32,
  },
  version: {
      color: colors.textLight,
  },
});


