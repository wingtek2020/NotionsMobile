import React from 'react';
import RootNavigator from './navigation/RootNavigator';
import AppProviders from './AppProviders';

export default function AppRoot() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
