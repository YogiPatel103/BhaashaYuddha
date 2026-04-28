import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { THEME_LABELS, type ThemeId } from '../theme/colors';

const THEME_OPTIONS: ThemeId[] = ['light', 'dark', 'nightSky'];

export function ThemePillToggle() {
  const { theme, themeId, setTheme } = useTheme();
  return (
    <View style={[styles.pill, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {THEME_OPTIONS.map((id) => {
        const active = themeId === id;
        return (
          <TouchableOpacity
            key={id}
            style={[styles.option, active && { backgroundColor: theme.primary }]}
            onPress={() => setTheme(id)}
          >
            <Text style={[styles.label, { color: active ? '#FFFFFF' : theme.text }]}>
              {THEME_LABELS[id]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    borderRadius: 50,
    borderWidth: 1,
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
  },
});
