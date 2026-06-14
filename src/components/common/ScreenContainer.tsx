/**
 * ScreenContainer
 * Reusable wrapper for all screens.
 * Handles SafeAreaView, background color, and scrollable content.
 */

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../../store';
import { getColors, spacing } from '../../theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  /** Enable scrollable content */
  scrollable?: boolean;
  /** Override content padding */
  contentStyle?: StyleProp<ViewStyle>;
  /** Remove default horizontal padding */
  noPadding?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = false,
  contentStyle,
  noPadding = false,
}) => {
  const themeMode = useAppStore(state => state.themeMode);
  const colors = getColors(themeMode);

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.background },
  ];

  const innerStyle = [
    styles.inner,
    !noPadding && styles.padding,
    contentStyle,
  ];

  if (scrollable) {
    return (
      <SafeAreaView style={containerStyle}>
        <ScrollView
          contentContainerStyle={innerStyle}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyle}>
      <View style={innerStyle}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: spacing.lg,
  },
});
