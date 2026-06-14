/**
 * Root Navigator
 * Main navigation entry point using React Navigation native stack.
 * All screens are registered here.
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '../screens/HomeScreen';
import { Routes } from './routes';
import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={Routes.Home}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
        }}>
        <Stack.Screen name={Routes.Home} component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
