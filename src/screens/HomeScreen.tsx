import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';
import { useLearnStore } from '../store/learnStore';
import { useSettingsStore } from '../store/settingsStore';
import { APP_NAME, PUBLISHED_BY } from '../constants/app';
import { xpForNextLevel } from '../utils/xp';

export function HomeScreen() {
  const { theme } = useTheme();
  const { xp, streak, hearts, hydrate } = useLearnStore();
  const dailyXpGoal = useSettingsStore((s) => s.dailyXpGoal);
  const { current, needed, level } = xpForNextLevel(xp);

  useEffect(() => {
    hydrate();
  }, []);

  const goalProgress = Math.min(1, current / needed);

  return (
    <ScreenWrapper scrollable>
      <View style={styles.header}>
        <ThemedText variant="title" style={{ color: theme.primary }}>
          {APP_NAME}
        </ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          {PUBLISHED_BY}
        </ThemedText>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <ThemedCard style={styles.statCard}>
          <ThemedText variant="title" style={{ color: theme.primary }}>🔥</ThemedText>
          <ThemedText variant="subtitle">{streak}</ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>Streak</ThemedText>
        </ThemedCard>
        <ThemedCard style={styles.statCard}>
          <ThemedText variant="title" style={{ color: '#EF4444' }}>❤️</ThemedText>
          <ThemedText variant="subtitle">{hearts}/5</ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>Hearts</ThemedText>
        </ThemedCard>
        <ThemedCard style={styles.statCard}>
          <ThemedText variant="title" style={{ color: theme.gold }}>⭐</ThemedText>
          <ThemedText variant="subtitle">{xp}</ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>XP</ThemedText>
        </ThemedCard>
      </View>

      {/* Level Progress */}
      <ThemedCard style={styles.progressCard}>
        <View style={styles.levelRow}>
          <ThemedText variant="label">Level {level}</ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>
            {current}/{needed} XP
          </ThemedText>
        </View>
        <View style={[styles.progressBar, { backgroundColor: theme.surface }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: theme.primary, width: `${goalProgress * 100}%` },
            ]}
          />
        </View>
      </ThemedCard>

      {/* Daily Goal */}
      <ThemedCard style={styles.goalCard}>
        <ThemedText variant="subtitle">🎯 Daily Goal</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          Earn {dailyXpGoal} XP today
        </ThemedText>
        <View style={[styles.progressBar, { backgroundColor: theme.surface, marginTop: 8 }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: theme.teal,
                width: `${Math.min(1, xp / dailyXpGoal) * 100}%`,
              },
            ]}
          />
        </View>
      </ThemedCard>

      {/* Continue CTA */}
      <TouchableOpacity style={[styles.ctaButton, { backgroundColor: theme.primary }]}>
        <ThemedText variant="subtitle" style={{ color: '#FFFFFF' }}>
          ▶ Continue Learning
        </ThemedText>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 12 },
  statCard: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 12 },
  progressCard: { marginHorizontal: 16, marginBottom: 12 },
  goalCard: { marginHorizontal: 16, marginBottom: 16 },
  levelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressBar: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  ctaButton: {
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
});
