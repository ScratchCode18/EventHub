import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EventProvider } from './src/services/EventContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <EventProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </EventProvider>
    </SafeAreaProvider>
  );
}
