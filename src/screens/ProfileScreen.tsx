import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';
import { useLearnStore } from '../store/learnStore';
import { xpToLevel, xpForNextLevel } from '../utils/xp';

export function ProfileScreen({
  onNavigateToSettings,
}: {
  onNavigateToSettings?: () => void;
}) {
  const { theme } = useTheme();
  const { xp, streak, longestStreak } = useLearnStore();
  const level = xpToLevel(xp);
  const { current, needed } = xpForNextLevel(xp);

  return (
    <ScreenWrapper scrollable>
      {/* Avatar + Info */}
      <View style={styles.avatarSection}>
        <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
          <ThemedText variant="title" style={{ fontSize: 40 }}>
            🧙
          </ThemedText>
        </View>
        <ThemedText variant="title" style={{ marginTop: 12 }}>
          @yogi_learner
        </ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          Learning Hindi, Sanskrit & more
        </ThemedText>
        <View style={[styles.levelBadge, { backgroundColor: theme.gold }]}>
          <ThemedText variant="label" style={{ color: '#1A1A1A' }}>
            Level {level}
          </ThemedText>
        </View>
      </View>

      {/* XP Progress */}
      <ThemedCard style={styles.xpCard}>
        <View style={styles.xpRow}>
          <ThemedText variant="label">XP Progress</ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>
            {current}/{needed}
          </ThemedText>
        </View>
        <View style={[styles.progressBar, { backgroundColor: theme.surface }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: theme.gold, width: `${(current / needed) * 100}%` },
            ]}
          />
        </View>
        <ThemedText variant="caption" color={theme.textMuted} style={{ marginTop: 4 }}>
          Total XP: {xp}
        </ThemedText>
      </ThemedCard>

      {/* Stats */}
      <View style={styles.statsRow}>
        <ThemedCard style={styles.statCard}>
          <ThemedText variant="subtitle" style={{ color: theme.primary }}>
            🔥 {streak}
          </ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>
            Current Streak
          </ThemedText>
        </ThemedCard>
        <ThemedCard style={styles.statCard}>
          <ThemedText variant="subtitle" style={{ color: theme.gold }}>
            ⭐ {longestStreak}
          </ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>
            Best Streak
          </ThemedText>
        </ThemedCard>
      </View>

      {/* Achievements placeholder */}
      <ThemedCard style={styles.achievementsCard}>
        <ThemedText variant="subtitle">🏅 Achievements</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted} style={{ marginTop: 8 }}>
          Complete lessons to earn badges! {/* TODO: Real achievements */}
        </ThemedText>
      </ThemedCard>

      {/* Duel record placeholder */}
      <ThemedCard style={styles.duelCard}>
        <ThemedText variant="subtitle">⚔️ Duel Record</ThemedText>
        <View style={styles.duelRow}>
          <ThemedText variant="body" style={{ color: '#22C55E' }}>
            W: 0
          </ThemedText>
          <ThemedText variant="body" style={{ color: '#EF4444' }}>
            L: 0
          </ThemedText>
        </View>
        {/* TODO: Real duel history from Supabase */}
      </ThemedCard>

      {/* Settings Button */}
      {onNavigateToSettings && (
        <TouchableOpacity
          style={[
            styles.settingsBtn,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
          onPress={onNavigateToSettings}
        >
          <ThemedText variant="label">⚙️ Settings</ThemedText>
        </TouchableOpacity>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  avatarSection: { alignItems: 'center', padding: 24, paddingBottom: 12 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelBadge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 50,
    marginTop: 8,
  },
  xpCard: { marginHorizontal: 16, marginBottom: 12 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressBar: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 12 },
  statCard: { flex: 1, alignItems: 'center', gap: 4 },
  achievementsCard: { marginHorizontal: 16, marginBottom: 12 },
  duelCard: { marginHorizontal: 16, marginBottom: 12 },
  duelRow: { flexDirection: 'row', gap: 20, marginTop: 8 },
  settingsBtn: {
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
});
