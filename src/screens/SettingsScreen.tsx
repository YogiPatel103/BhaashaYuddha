import React from 'react';
import { View, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { ThemePillToggle } from '../components/ThemePillToggle';
import { useTheme } from '../theme/ThemeContext';
import { useSettingsStore } from '../store/settingsStore';
import { LEARNABLE_LANGUAGES } from '../data/languages';
import { APP_TAGLINE, APP_VERSION } from '../constants/app';

const XP_GOALS: Array<10 | 20 | 30 | 50> = [10, 20, 30, 50];

export function SettingsScreen({ onBack }: { onBack?: () => void }) {
  const { theme } = useTheme();
  const {
    notificationsEnabled,
    setNotifications,
    soundEnabled,
    setSound,
    micEnabled,
    setMic,
    dailyXpGoal,
    setDailyXpGoal,
    downloadedPacks,
    downloadProgress,
    startDownload,
  } = useSettingsStore();

  return (
    <ScreenWrapper scrollable>
      {/* Header */}
      <View style={styles.header}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ThemedText variant="label" style={{ color: theme.primary }}>
              ← Back
            </ThemedText>
          </TouchableOpacity>
        )}
        <ThemedText variant="title">⚙️ Settings</ThemedText>
      </View>

      {/* APPEARANCE */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Appearance
      </ThemedText>
      <ThemedCard style={styles.section}>
        <ThemedText variant="label" style={{ marginBottom: 12 }}>
          Theme
        </ThemedText>
        <ThemePillToggle />
      </ThemedCard>

      {/* NOTIFICATIONS */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Notifications
      </ThemedText>
      <ThemedCard style={styles.section}>
        <View style={styles.row}>
          <ThemedText variant="body">Daily Reminder</ThemedText>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotifications}
            trackColor={{ false: theme.surface, true: theme.primary }}
          />
        </View>
        {notificationsEnabled && (
          <View style={styles.row}>
            <ThemedText variant="body">Reminder Time</ThemedText>
            <ThemedText variant="label" style={{ color: theme.primary }}>
              08:00 AM
            </ThemedText>
          </View>
        )}
      </ThemedCard>

      {/* PREFERENCES */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Preferences
      </ThemedText>
      <ThemedCard style={styles.section}>
        <View style={styles.row}>
          <ThemedText variant="body">🔊 Sound Effects</ThemedText>
          <Switch
            value={soundEnabled}
            onValueChange={setSound}
            trackColor={{ false: theme.surface, true: theme.primary }}
          />
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <View style={styles.row}>
          <ThemedText variant="body">🎤 Microphone</ThemedText>
          <Switch
            value={micEnabled}
            onValueChange={setMic}
            trackColor={{ false: theme.surface, true: theme.primary }}
          />
        </View>
      </ThemedCard>

      {/* DAILY XP GOAL */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Daily XP Goal
      </ThemedText>
      <ThemedCard style={styles.section}>
        <View style={styles.xpGoalRow}>
          {XP_GOALS.map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.xpGoalBtn,
                {
                  backgroundColor: dailyXpGoal === g ? theme.primary : theme.surface,
                  borderColor: theme.border,
                },
              ]}
              onPress={() => setDailyXpGoal(g)}
            >
              <ThemedText
                variant="label"
                style={{ color: dailyXpGoal === g ? '#FFF' : theme.text }}
              >
                {g} XP
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedCard>

      {/* OFFLINE / LANGUAGE PACKS */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Offline Language Packs
      </ThemedText>
      <ThemedCard style={styles.section}>
        {LEARNABLE_LANGUAGES.slice(0, 8).map((lang) => {
          const downloaded = downloadedPacks.includes(lang.id);
          const progress = downloadProgress[lang.id];
          return (
            <View key={lang.id} style={styles.packRow}>
              <View style={{ flex: 1 }}>
                <ThemedText variant="label">{lang.name}</ThemedText>
                {progress !== undefined && (
                  <View style={[styles.downloadBar, { backgroundColor: theme.surface }]}>
                    <View
                      style={[
                        styles.downloadFill,
                        { backgroundColor: theme.primary, width: `${progress}%` },
                      ]}
                    />
                  </View>
                )}
              </View>
              {downloaded ? (
                <ThemedText variant="caption" style={{ color: theme.success }}>
                  ✓ Downloaded
                </ThemedText>
              ) : progress !== undefined ? (
                <ThemedText variant="caption" color={theme.textMuted}>
                  {progress}%
                </ThemedText>
              ) : (
                <TouchableOpacity onPress={() => startDownload(lang.id)}>
                  <ThemedText variant="label" style={{ color: theme.primary }}>
                    ↓
                  </ThemedText>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
        <ThemedText variant="caption" color={theme.textMuted} style={{ marginTop: 8 }}>
          {/* TODO: Real pack download from Supabase Storage */}
          Showing 8 of {LEARNABLE_LANGUAGES.length} languages
        </ThemedText>
      </ThemedCard>

      {/* ACCOUNT */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Account
      </ThemedText>
      <ThemedCard style={styles.section}>
        {['Edit Username', 'Change Email', 'Change Password', 'Delete Account'].map((item) => (
          <TouchableOpacity key={item} style={styles.menuItem}>
            <ThemedText variant="body">{item}</ThemedText>
            <ThemedText variant="body" color={theme.textMuted}>
              ›
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedCard>

      {/* ABOUT */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        About
      </ThemedText>
      <ThemedCard style={[styles.section, styles.aboutCard]}>
        <ThemedText variant="subtitle" style={{ color: theme.primary, textAlign: 'center' }}>
          {APP_TAGLINE}
        </ThemedText>
        <ThemedText
          variant="caption"
          color={theme.textMuted}
          style={{ textAlign: 'center', marginTop: 8 }}
        >
          Version {APP_VERSION}
        </ThemedText>
        <View style={[styles.divider, { backgroundColor: theme.border, marginVertical: 12 }]} />
        {['Privacy Policy', 'Terms of Service', 'Licenses'].map((item) => (
          <TouchableOpacity key={item} style={styles.menuItem}>
            <ThemedText variant="body">{item}</ThemedText>
            <ThemedText variant="body" color={theme.textMuted}>
              ›
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedCard>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  backBtn: { marginBottom: 8 },
  sectionTitle: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  section: { marginHorizontal: 16, marginBottom: 4 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: { height: 1, marginVertical: 4 },
  xpGoalRow: { flexDirection: 'row', gap: 8 },
  xpGoalBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  packRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 12 },
  downloadBar: { height: 4, borderRadius: 2, marginTop: 4, overflow: 'hidden' },
  downloadFill: { height: 4, borderRadius: 2 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  aboutCard: { marginBottom: 40 },
});
