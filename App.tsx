import 'react-native-gesture-handler';
import 'react-native-reanimated';
import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import AppRoot from './src/app/AppRoot';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <AppRoot />
    </SafeAreaView>
  );
}
