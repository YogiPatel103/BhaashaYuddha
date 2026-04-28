import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';
import { useSettingsStore } from '../store/settingsStore';

export function DuelScreen() {
  const { theme } = useTheme();
  const isOffline = useSettingsStore((s) => s.isOffline);

  if (isOffline) {
    return (
      <ScreenWrapper>
        <View style={styles.lockedContainer}>
          <ThemedText variant="title">🔒</ThemedText>
          <ThemedText variant="subtitle" style={{ marginTop: 12 }}>
            Duel Mode Unavailable
          </ThemedText>
          <ThemedCard style={styles.tooltipCard}>
            <ThemedText variant="body" color={theme.textSecondary} style={{ textAlign: 'center' }}>
              Requires internet connection
            </ThemedText>
          </ThemedCard>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper scrollable>
      <View style={styles.header}>
        <ThemedText variant="title">⚔️ Duel</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          Challenge players worldwide
        </ThemedText>
      </View>

      {/* Random Duel */}
      <ThemedCard style={styles.modeCard}>
        <ThemedText variant="subtitle">🎲 Random Duel</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted} style={{ marginVertical: 6 }}>
          Match against a random player of similar skill
        </ThemedText>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.primary }]}>
          <ThemedText variant="label" style={{ color: '#FFF' }}>
            Find Match
          </ThemedText>
        </TouchableOpacity>
      </ThemedCard>

      {/* Friend Duel */}
      <ThemedCard style={styles.modeCard}>
        <ThemedText variant="subtitle">👥 Friend Duel</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted} style={{ marginVertical: 6 }}>
          Challenge a friend by their @username
        </ThemedText>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.teal }]}>
          <ThemedText variant="label" style={{ color: '#FFF' }}>
            Challenge Friend
          </ThemedText>
        </TouchableOpacity>
      </ThemedCard>

      {/* Duel Info */}
      <ThemedCard style={styles.infoCard}>
        <ThemedText variant="label" style={{ marginBottom: 8 }}>
          ℹ️ How Duels Work
        </ThemedText>
        <ThemedText variant="caption" color={theme.textSecondary}>
          • 10 questions, 10 seconds each
        </ThemedText>
        <ThemedText variant="caption" color={theme.textSecondary}>
          • +100 pts per correct answer
        </ThemedText>
        <ThemedText variant="caption" color={theme.textSecondary}>
          • +50 bonus if answered under 3s
        </ThemedText>
        <ThemedText variant="caption" color={theme.textSecondary}>
          • Winner earns XP + Victory badge
        </ThemedText>
      </ThemedCard>

      {/* Placeholder - coming soon */}
      <View style={styles.comingSoon}>
        <ThemedText variant="caption" color={theme.textMuted}>
          {/* TODO: Implement full Supabase Realtime duel lobby */}
          Full duel matchmaking coming soon
        </ThemedText>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  lockedContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  tooltipCard: { marginTop: 12, paddingHorizontal: 24 },
  modeCard: { marginHorizontal: 16, marginBottom: 12 },
  actionButton: { borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  infoCard: { marginHorizontal: 16, marginBottom: 12 },
  comingSoon: { alignItems: 'center', padding: 20 },
});
