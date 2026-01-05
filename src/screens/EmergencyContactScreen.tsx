/**
 * @file EmergencyContactScreen.tsx
 * @description Acil durum kişisi ekleme ekranı
 * @author Health Wearable Team
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSettingsStore } from '../store/useSettingsStore';
import { Button } from '../components/common/Button';
import { isValidPhoneNumber, isValidName } from '../utils/validators';
import { Card } from '../components/common/Card';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';

export const EmergencyContactScreen = () => {
  const navigation = useNavigation();
  const { emergencyContact, setEmergencyContact } = useSettingsStore();
  const { t } = useLanguage();
  const { colors } = useTheme();

  const [name, setName] = useState(emergencyContact?.name || '');
  const [phone, setPhone] = useState(emergencyContact?.phone || '');

  const handleSave = () => {
    // ... (validators remain same)
    if (!isValidName(name)) {
      Alert.alert(t('emergencyContact.errorTitle'), t('emergencyContact.invalidName'));
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      Alert.alert(t('emergencyContact.errorTitle'), t('emergencyContact.invalidPhone'));
      return;
    }

    setEmergencyContact({ name, phone });
    Alert.alert(t('emergencyContact.successTitle'), t('emergencyContact.successMsg'), [
      { text: t('emergencyContact.ok'), onPress: () => navigation.goBack() },
    ]);
  };

  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('emergencyContact.pageTitle')}</Text>
      <Text style={styles.description}>
        {t('emergencyContact.description')}
      </Text>

      <Card>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('emergencyContact.nameLabel')}</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder={t('emergencyContact.namePlaceholder')}
            placeholderTextColor={colors.textLight}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('emergencyContact.phoneLabel')}</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder={t('emergencyContact.phonePlaceholder')}
            keyboardType="phone-pad"
            placeholderTextColor={colors.textLight}
          />
        </View>
      </Card>

      <Button title={t('emergencyContact.save')} onPress={handleSave} style={styles.saveButton} />
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 24,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  saveButton: {
    marginTop: 24,
  },
});


