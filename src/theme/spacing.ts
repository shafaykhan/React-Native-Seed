/**
 * Spacing Design Tokens
 * Use these consistently across all components.
 * Based on a 4pt grid system.
 */

export const spacing = {
  /** 2px */
  xxs: 2,
  /** 4px */
  xs: 4,
  /** 8px */
  sm: 8,
  /** 12px */
  md: 12,
  /** 16px */
  lg: 16,
  /** 20px */
  xl: 20,
  /** 24px */
  xxl: 24,
  /** 32px */
  xxxl: 32,
  /** 40px */
  huge: 40,
  /** 48px */
  giant: 48,
  /** 64px */
  massive: 64,
} as const;

export type SpacingKey = keyof typeof spacing;
