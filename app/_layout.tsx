import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { useLearnStore } from '../src/store/learnStore';
import { usePracticeStore } from '../src/store/practiceStore';
import { useSettingsStore } from '../src/store/settingsStore';
import { checkConnectivity } from '../src/utils/network';

export default function RootLayout() {
  useEffect(() => {
    useLearnStore.getState().hydrate();
    usePracticeStore.getState().hydrate();
    useSettingsStore.getState().hydrate();
    checkConnectivity();
    const interval = setInterval(checkConnectivity, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
