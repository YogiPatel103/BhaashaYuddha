import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';

const MOCK_LEADERBOARD = [
  { rank: 1, username: '@arjun_hi', xp: 2840, streak: 42, flag: '🇮🇳' },
  { rank: 2, username: '@priya_te', xp: 2100, streak: 31, flag: '🇮🇳' },
  { rank: 3, username: '@rahul_bn', xp: 1950, streak: 28, flag: '🇮🇳' },
  { rank: 4, username: '@divya_ta', xp: 1700, streak: 19, flag: '🇮🇳' },
  { rank: 5, username: '@yogi_sa', xp: 1580, streak: 15, flag: '🇮🇳' },
];

const MEDAL = ['🥇', '🥈', '🥉'];

export function LeaderboardScreen() {
  const { theme } = useTheme();

  return (
    <ScreenWrapper scrollable>
      <View style={styles.header}>
        <ThemedText variant="title">🏆 Leaderboard</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          Weekly XP · Friends
        </ThemedText>
      </View>

      <FlatList
        data={MOCK_LEADERBOARD}
        keyExtractor={(item) => item.username}
        scrollEnabled={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ThemedCard style={styles.entry}>
            <ThemedText variant="subtitle" style={{ width: 32 }}>
              {MEDAL[item.rank - 1] || `${item.rank}`}
            </ThemedText>
            <View style={styles.info}>
              <ThemedText variant="label">{item.username}</ThemedText>
              <ThemedText variant="caption" color={theme.textMuted}>
                🔥 {item.streak} day streak
              </ThemedText>
            </View>
            <ThemedText variant="subtitle" style={{ color: theme.gold }}>
              {item.xp} XP
            </ThemedText>
          </ThemedCard>
        )}
      />

      <ThemedCard style={styles.friendsNote}>
        <ThemedText variant="caption" color={theme.textMuted} style={{ textAlign: 'center' }}>
          {/* TODO: Replace with real friends leaderboard from Supabase */}
          Connect with friends to see their rankings here
        </ThemedText>
      </ThemedCard>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  list: { paddingHorizontal: 16, gap: 8 },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  info: { flex: 1 },
  friendsNote: { margin: 16, marginTop: 8 },
});
