/**
 * Logger Utility
 * Wraps console methods to allow easy suppression in production builds.
 * In release builds, only warnings and errors are emitted.
 */

const isDev = __DEV__;

export const logger = {
  log: (...args: unknown[]): void => {
    if (isDev) {
      console.log('[LOG]', ...args);
    }
  },

  info: (...args: unknown[]): void => {
    if (isDev) {
      console.info('[INFO]', ...args);
    }
  },

  warn: (...args: unknown[]): void => {
    console.warn('[WARN]', ...args);
  },

  error: (...args: unknown[]): void => {
    console.error('[ERROR]', ...args);
  },

  debug: (...args: unknown[]): void => {
    if (isDev) {
      console.debug('[DEBUG]', ...args);
    }
  },
};
