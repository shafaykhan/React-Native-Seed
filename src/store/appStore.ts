/**
 * App Store — Zustand
 * Global application state: theme mode and loading state.
 * Extend this store as your app grows. Keep it lean.
 */

import { create } from 'zustand';
import type { ThemeMode } from '../theme';

interface AppState {
  /** Current visual theme */
  themeMode: ThemeMode;
  /** Global loading indicator */
  isLoading: boolean;

  // Actions
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>(set => ({
  themeMode: 'light',
  isLoading: false,

  setThemeMode: (mode: ThemeMode) => set({ themeMode: mode }),

  toggleTheme: () =>
    set(state => ({
      themeMode: state.themeMode === 'light' ? 'dark' : 'light',
    })),

  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));
