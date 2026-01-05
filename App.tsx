/**
 * @file App.tsx
 * @description Uygulama giriş noktası
 * @author Health Wearable Team
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { Colors } from './src/constants/colors';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Colors.background}
      />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

export default App;
