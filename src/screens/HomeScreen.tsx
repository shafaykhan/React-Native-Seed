/**
 * HomeScreen
 * Default starter screen. Replace with your app's entry point.
 * Demonstrates: navigation, theme system, Zustand, MMKV.
 */

import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { AppText } from '../components/common/AppText';
import { AppButton } from '../components/common/AppButton';
import { useAppStore } from '../store';
import { getColors, spacing } from '../theme';
import { setItem, getItem } from '../storage/mmkv';
import { StorageKeys } from '../storage/storageKeys';
import { logger } from '../utils/logger';

export const HomeScreen: React.FC = () => {
  const themeMode = useAppStore(state => state.themeMode);
  const toggleTheme = useAppStore(state => state.toggleTheme);
  const isLoading = useAppStore(state => state.isLoading);
  const setLoading = useAppStore(state => state.setLoading);
  const colors = getColors(themeMode);

  useEffect(() => {
    // Persist theme preference to MMKV on change
    setItem(StorageKeys.THEME_MODE, themeMode);
    logger.info(`Theme changed to: ${themeMode}`);
  }, [themeMode]);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const storedTheme = getItem(StorageKeys.THEME_MODE);

  return (
    <ScreenContainer>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={[styles.badge, { backgroundColor: colors.primary + '20' }]}>
          <AppText preset="label" color={colors.primary}>
            STARTER TEMPLATE
          </AppText>
        </View>
        <AppText preset="hero" align="center" style={styles.heroTitle}>
          React Native{'\n'}Seed 🌱
        </AppText>
        <AppText preset="bodyLarge" secondary align="center" style={styles.heroSubtitle}>
          A clean, scalable foundation for your next mobile application.
        </AppText>
      </View>

      {/* Status Cards */}
      <View style={styles.cardRow}>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <AppText preset="label" color={colors.success}>
            ✓ NAVIGATION
          </AppText>
          <AppText preset="caption" secondary style={styles.cardDetail}>
            React Navigation
          </AppText>
        </View>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <AppText preset="label" color={colors.success}>
            ✓ STATE
          </AppText>
          <AppText preset="caption" secondary style={styles.cardDetail}>
            Zustand
          </AppText>
        </View>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <AppText preset="label" color={colors.success}>
            ✓ STORAGE
          </AppText>
          <AppText preset="caption" secondary style={styles.cardDetail}>
            MMKV
          </AppText>
        </View>
      </View>

      {/* Info Section */}
      <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText preset="label" secondary>
          Current Theme
        </AppText>
        <AppText preset="h3" color={colors.primary}>
          {themeMode.toUpperCase()}
        </AppText>
        <View style={styles.divider} />
        <AppText preset="label" secondary>
          Persisted to MMKV
        </AppText>
        <AppText preset="bodyMedium">
          {storedTheme ? String(storedTheme) : 'not yet stored'}
        </AppText>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <AppButton
          label={`Switch to ${themeMode === 'light' ? 'Dark' : 'Light'} Mode`}
          onPress={toggleTheme}
          variant="primary"
          size="lg"
          fullWidth
        />
        <View style={styles.spacer} />
        <AppButton
          label={isLoading ? 'Loading...' : 'Test Loading State'}
          onPress={handleLoadingDemo}
          variant="outline"
          size="lg"
          fullWidth
          loading={isLoading}
        />
      </View>

      {/* Footer */}
      <AppText preset="caption" secondary align="center" style={styles.footer}>
        React Native Seed • v0.1.0
      </AppText>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heroSection: {
    alignItems: 'center',
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    marginBottom: spacing.lg,
  },
  heroTitle: {
    marginBottom: spacing.md,
  },
  heroSubtitle: {
    maxWidth: 280,
  },
  cardRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  card: {
    flex: 1,
    padding: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  cardDetail: {
    marginTop: spacing.xs,
  },
  infoBox: {
    padding: spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: spacing.sm,
  },
  actions: {
    marginBottom: spacing.lg,
  },
  spacer: {
    height: spacing.sm,
  },
  footer: {
    paddingBottom: spacing.lg,
  },
});
