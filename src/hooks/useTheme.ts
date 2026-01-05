/**
 * @file useTheme.ts
 * @description Hook to access current theme colors
 */

import { useSettingsStore } from '../store/useSettingsStore';
import { LightColors, DarkColors } from '../constants/colors';

export const useTheme = () => {
  const { nightMode } = useSettingsStore();

  // Simple check: if night mode is manually enabled, use dark theme
  // We could also check system preference or time-based logic here
  const isDark = nightMode.enabled;

  const colors = isDark ? DarkColors : LightColors;

  return { colors, isDark };
};


