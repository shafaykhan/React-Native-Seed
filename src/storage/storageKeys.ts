/**
 * Storage Keys
 * Centralized constants for all MMKV storage keys.
 * Never use raw strings in storage calls — always use these constants.
 */

export const StorageKeys = {
  THEME_MODE: 'theme_mode',
  APP_VERSION: 'app_version',
  ONBOARDING_COMPLETE: 'onboarding_complete',
  USER_PREFERENCES: 'user_preferences',
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];
