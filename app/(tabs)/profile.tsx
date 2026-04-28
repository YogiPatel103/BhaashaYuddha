import React, { useState } from 'react';
import { ProfileScreen } from '../../src/screens/ProfileScreen';
import { SettingsScreen } from '../../src/screens/SettingsScreen';

export default function ProfileTab() {
  const [showSettings, setShowSettings] = useState(false);
  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }
  return <ProfileScreen onNavigateToSettings={() => setShowSettings(true)} />;
}
