import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';
import { LocationProvider } from './src/context/LocationContext';
import LocationGuard from './src/components/LocationGuard';

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <RootNavigator />
        <LocationGuard />
      </LocationProvider>
    </AuthProvider>
  );
}