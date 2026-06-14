/**
 * Helpers Utility
 * Minimal generic helper functions.
 * Keep this file lean — only add genuinely reusable helpers.
 */

import { Platform } from 'react-native';

/** Returns true if running on iOS */
export const isIOS = Platform.OS === 'ios';

/** Returns true if running on Android */
export const isAndroid = Platform.OS === 'android';

/**
 * Delays execution for a given number of milliseconds.
 * Useful for simulating async operations in development.
 */
export const sleep = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Safely parses a JSON string. Returns null on failure.
 */
export const safeJsonParse = <T>(value: string): T | null => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

/**
 * Capitalizes the first letter of a string.
 */
export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

/**
 * Clamps a number between min and max.
 */
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
