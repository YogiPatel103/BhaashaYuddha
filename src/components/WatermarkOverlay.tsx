import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const { width, height } = Dimensions.get('window');

export function WatermarkOverlay() {
  const { themeId } = useTheme();

  if (themeId !== 'nightSky') return null;

  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={styles.text}>Published by Yogi Halai</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    zIndex: 0,
    pointerEvents: 'none' as any,
  },
  text: {
    color: '#FFFFFF',
    opacity: 0.15,
    fontSize: 11,
    fontStyle: 'italic',
    textAlign: 'right',
  },
});
