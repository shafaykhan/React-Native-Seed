/**
 * AppButton
 * Reusable, theme-aware button component.
 * Supports variants: primary, secondary, outline, ghost.
 */

import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { useAppStore } from '../../store';
import { getColors, spacing } from '../../theme';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  /** Button label */
  label: string;
  /** Press handler */
  onPress: () => void;
  /** Visual variant */
  variant?: ButtonVariant;
  /** Size preset */
  size?: ButtonSize;
  /** Disabled state */
  disabled?: boolean;
  /** Loading state — shows spinner and disables press */
  loading?: boolean;
  /** Full width button */
  fullWidth?: boolean;
  /** Additional container styles */
  style?: StyleProp<ViewStyle>;
}

const sizeMap = {
  sm: { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, borderRadius: 8 },
  md: { paddingVertical: spacing.sm + 2, paddingHorizontal: spacing.lg, borderRadius: 10 },
  lg: { paddingVertical: spacing.md, paddingHorizontal: spacing.xxl, borderRadius: 12 },
};

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}) => {
  const themeMode = useAppStore(state => state.themeMode);
  const colors = getColors(themeMode);

  const isDisabled = disabled || loading;

  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: isDisabled ? colors.textDisabled : colors.primary,
        };
      case 'secondary':
        return {
          backgroundColor: isDisabled ? colors.surface : colors.surface,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: isDisabled ? colors.textDisabled : colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
        };
    }
  };

  const getTextColor = (): string => {
    if (isDisabled) return colors.textDisabled;
    switch (variant) {
      case 'primary':
        return colors.textInverse;
      case 'secondary':
        return colors.textPrimary;
      case 'outline':
      case 'ghost':
        return colors.primary;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        styles.base,
        sizeMap[size],
        getVariantStyles(),
        fullWidth && styles.fullWidth,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? colors.textInverse : colors.primary}
        />
      ) : (
        <AppText preset="button" color={getTextColor()} noColor={false}>
          {label}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
});
