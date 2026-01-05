/**
 * @file Button.tsx
 * @description Genel kullanım için buton bileşeni
 * @author Health Wearable Team
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Colors } from '../../constants/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const { colors } = useTheme();

  const getBackgroundColor = () => {
    if (disabled) return '#E0E0E0'; // Could also use a theme color for disabled
    switch (variant) {
      case 'primary': return colors.primary;
      case 'secondary': return colors.secondary;
      case 'danger': return colors.danger;
      case 'outline': return 'transparent';
      default: return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return '#999999';
    if (variant === 'outline') return colors.text; // Outline text color should match theme text
    if (variant === 'primary' && colors.primary === '#FFFFFF') return '#000000'; // Dark theme primary button needs black text
    return '#FFFFFF';
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor() },
        variant === 'outline' && [styles.outline, { borderColor: colors.border }],
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }, textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4, // Squared corners
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  outline: {
    borderWidth: 1,
    borderColor: Colors.border, // Subtle border for outline
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});


