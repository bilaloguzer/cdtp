/**
 * @file Card.tsx
 * @description Genel kullanım için kart bileşeni
 * @author Health Wearable Team
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
// No Colors import needed as StyleSheet does not use it

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4, // More squared off like Notion blocks
    padding: 14,
    marginVertical: 6,
    borderWidth: 1,
    // Very subtle shadow for lift, or none for flat look
    shadowColor: 'rgba(15, 15, 15, 0.1)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 1,
  },
});


