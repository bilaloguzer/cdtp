/**
 * @file colors.ts
 * @description Theme-aware color palette
 */

export const LightColors = {
  primary: '#2F3437',      // Notion Black/Dark Gray
  secondary: '#EB5757',    // Soft Red
  success: '#0F7B6C',      // Muted Green
  warning: '#D9730D',      // Muted Orange
  danger: '#EB5757',       // Soft Red
  background: '#F7F6F3',   // Notion Light Beige/Gray Background
  card: '#FFFFFF',         // White
  text: '#37352F',         // Dark Gray Text
  textLight: '#9B9A97',    // Light Gray Text
  border: '#E1E1E0',       // Light Border
  
  // Specific Notion-like accents
  accentBlue: '#0B6E99',
  accentPurple: '#6940A5',
  accentPink: '#AD1A72',
};

export const DarkColors = {
  primary: '#FFFFFF',      // White
  secondary: '#FF6B6B',    // Soft Red
  success: '#26A69A',      // Muted Green
  warning: '#FBC02D',      // Muted Orange
  danger: '#FF6B6B',       // Soft Red
  background: '#191919',   // Dark Gray Background
  card: '#2F3437',         // Slightly Lighter Dark Gray
  text: '#E3E3E3',         // Off-white Text
  textLight: '#999999',    // Light Gray Text
  border: '#3F4447',       // Dark Border
  
  // Specific Notion-like accents
  accentBlue: '#529CCA',
  accentPurple: '#9D68D3',
  accentPink: '#D15796',
};

// Default export for backward compatibility during refactor
export const Colors = LightColors;
