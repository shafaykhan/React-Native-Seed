/**
 * Color Design Tokens
 * Supports light and dark modes.
 * Add new palettes here — never hard-code colors in components.
 */

export const palette = {
  // Brand
  primary: '#6C63FF',
  primaryDark: '#4B44CC',
  primaryLight: '#A89DFF',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  grey50: '#F9FAFB',
  grey100: '#F3F4F6',
  grey200: '#E5E7EB',
  grey300: '#D1D5DB',
  grey400: '#9CA3AF',
  grey500: '#6B7280',
  grey600: '#4B5563',
  grey700: '#374151',
  grey800: '#1F2937',
  grey900: '#111827',

  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Transparent
  transparent: 'transparent',
} as const;

export type ThemeMode = 'light' | 'dark';

export interface ColorTheme {
  // Backgrounds
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  textInverse: string;

  // Brand
  primary: string;
  primaryDark: string;
  primaryLight: string;

  // Borders
  border: string;
  borderFocus: string;

  // Semantic
  success: string;
  warning: string;
  error: string;
  info: string;

  // Misc
  shadow: string;
  overlay: string;
}

export const lightColors: ColorTheme = {
  background: palette.white,
  backgroundSecondary: palette.grey50,
  surface: palette.grey100,
  surfaceElevated: palette.white,

  textPrimary: palette.grey900,
  textSecondary: palette.grey500,
  textDisabled: palette.grey300,
  textInverse: palette.white,

  primary: palette.primary,
  primaryDark: palette.primaryDark,
  primaryLight: palette.primaryLight,

  border: palette.grey200,
  borderFocus: palette.primary,

  success: palette.success,
  warning: palette.warning,
  error: palette.error,
  info: palette.info,

  shadow: palette.black,
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const darkColors: ColorTheme = {
  background: palette.grey900,
  backgroundSecondary: palette.grey800,
  surface: palette.grey800,
  surfaceElevated: palette.grey700,

  textPrimary: palette.white,
  textSecondary: palette.grey400,
  textDisabled: palette.grey600,
  textInverse: palette.grey900,

  primary: palette.primaryLight,
  primaryDark: palette.primary,
  primaryLight: '#C4BBFF',

  border: palette.grey700,
  borderFocus: palette.primaryLight,

  success: palette.success,
  warning: palette.warning,
  error: palette.error,
  info: palette.info,

  shadow: palette.black,
  overlay: 'rgba(0, 0, 0, 0.7)',
};
