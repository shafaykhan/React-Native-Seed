/**
 * MMKV Storage
 * Fast synchronous key-value storage powered by react-native-mmkv v4.
 *
 * react-native-mmkv v4 (Nitro Module) API:
 *  - createMMKV() replaces `new MMKV()`
 *  - storage.remove(key) replaces `storage.delete(key)`
 *
 * Use the helper methods below — do not use the storage instance directly.
 */

import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({ id: 'app-storage' });

/**
 * Persist a string, number, or boolean value.
 */
export const setItem = (key: string, value: string | number | boolean): void => {
  storage.set(key, value);
};

/**
 * Retrieve a value by key. Returns null if not found.
 * Tries string first, then number, then boolean.
 */
export const getItem = (key: string): string | number | boolean | null => {
  const stringVal = storage.getString(key);
  if (stringVal !== undefined) return stringVal;

  const numberVal = storage.getNumber(key);
  if (numberVal !== undefined) return numberVal;

  const boolVal = storage.getBoolean(key);
  if (boolVal !== undefined) return boolVal;

  return null;
};

/**
 * Remove a single item by key.
 */
export const removeItem = (key: string): void => {
  storage.remove(key);
};

/**
 * Clear all stored data. Use with caution.
 */
export const clearAll = (): void => {
  storage.clearAll();
};
