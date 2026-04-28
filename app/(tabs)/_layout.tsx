import React from 'react';
import { Tabs } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeContext';

function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.tabBar,
          borderTopColor: theme.tabBarBorder,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="home" options={{ title: '🏠 Home' }} />
      <Tabs.Screen name="learn" options={{ title: '📖 Learn' }} />
      <Tabs.Screen name="duel" options={{ title: '⚔️ Duel' }} />
      <Tabs.Screen name="leaderboard" options={{ title: '🏆 Ranks' }} />
      <Tabs.Screen name="profile" options={{ title: '👤 Profile' }} />
    </Tabs>
  );
}

export default TabsLayout;
