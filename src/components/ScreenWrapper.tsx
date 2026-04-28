import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { WatermarkOverlay } from './WatermarkOverlay';
import { OfflineBanner } from './OfflineBanner';

interface ScreenWrapperProps {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: object;
}

export function ScreenWrapper({ children, scrollable = false, style }: ScreenWrapperProps) {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <OfflineBanner />
      {scrollable ? (
        <ScrollView
          style={[styles.scroll, { backgroundColor: theme.background }]}
          contentContainerStyle={[styles.scrollContent, style]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.container, { backgroundColor: theme.background }, style]}>
          {children}
        </View>
      )}
      <WatermarkOverlay />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 20 },
});
