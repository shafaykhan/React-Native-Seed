/**
 * Navigation Types
 * TypeScript types for all navigation stacks and screen params.
 * Extend when adding new screens.
 */

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Routes } from '../navigation/routes';

export type RootStackParamList = {
  [Routes.Home]: undefined;
};

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;
