/**
 * AppText
 * Reusable text component with preset styles and theme awareness.
 * Always use this instead of raw <Text> for consistency.
 */

import React from 'react';
import {
  Text,
  StyleSheet,
  type TextStyle,
  type StyleProp,
} from 'react-native';
import { useAppStore } from '../../store';
import { getColors, textPresets, type TextPreset } from '../../theme';

interface AppTextProps {
  children: React.ReactNode;
  /** Typography preset — defaults to 'body' */
  preset?: TextPreset;
  /** Override color */
  color?: string;
  /** Additional styles */
  style?: StyleProp<TextStyle>;
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Number of lines before truncation */
  numberOfLines?: number;
  /** Use secondary text color */
  secondary?: boolean;
  /** Disable default theme color (useful when a custom color is passed) */
  noColor?: boolean;
}

export const AppText: React.FC<AppTextProps> = ({
  children,
  preset = 'body',
  color,
  style,
  align = 'left',
  numberOfLines,
  secondary = false,
  noColor = false,
}) => {
  const themeMode = useAppStore(state => state.themeMode);
  const colors = getColors(themeMode);

  const resolvedColor = noColor
    ? undefined
    : color ?? (secondary ? colors.textSecondary : colors.textPrimary);

  return (
    <Text
      style={[
        styles.base,
        textPresets[preset],
        { textAlign: align },
        resolvedColor ? { color: resolvedColor } : null,
        style,
      ]}
      numberOfLines={numberOfLines}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
