/**
 * Theme Index
 * Central export for all theme tokens.
 * Import from here in all components: import { theme } from '@/theme';
 */

import { lightColors, darkColors, type ColorTheme, type ThemeMode } from './colors';
import { spacing } from './spacing';
import { fontSizes, fontWeights, lineHeights, letterSpacings, textPresets } from './typography';

export const theme = {
  colors: {
    light: lightColors,
    dark: darkColors,
  },
  spacing,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacings,
  textPresets,
} as const;

/**
 * Helper to get the correct color palette based on current theme mode.
 */
export const getColors = (mode: ThemeMode): ColorTheme => {
  return mode === 'dark' ? darkColors : lightColors;
};

// Re-export all types and tokens
export type { ColorTheme, ThemeMode };
export { lightColors, darkColors } from './colors';
export { spacing } from './spacing';
export { fontSizes, fontWeights, lineHeights, letterSpacings, textPresets } from './typography';
export type { TextPreset } from './typography';
export type { SpacingKey } from './spacing';
