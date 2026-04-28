import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';
import { useLearnStore } from '../store/learnStore';
import { LEARNABLE_LANGUAGES } from '../data/languages';

const SKILL_TREE = [
  { id: 'greetings', title: 'Greetings', icon: '👋', xpReward: 20, unlocked: true },
  { id: 'numbers', title: 'Numbers', icon: '🔢', xpReward: 20, unlocked: true },
  { id: 'family', title: 'Family', icon: '👨‍👩‍👧', xpReward: 30, unlocked: false },
  { id: 'food', title: 'Food & Drink', icon: '🍛', xpReward: 30, unlocked: false },
  { id: 'colors', title: 'Colours', icon: '🎨', xpReward: 25, unlocked: false },
  { id: 'travel', title: 'Travel', icon: '✈️', xpReward: 40, unlocked: false },
  { id: 'phrases', title: 'Phrases', icon: '💬', xpReward: 35, unlocked: false },
  { id: 'grammar', title: 'Grammar', icon: '📚', xpReward: 50, unlocked: false },
];

export function LearnScreen() {
  const { theme } = useTheme();
  const { selectedLanguage, setLanguage, addXP, hydrate } = useLearnStore();

  useEffect(() => {
    hydrate();
  }, []);

  const selectedLang = LEARNABLE_LANGUAGES.find((l) => l.id === selectedLanguage);

  return (
    <ScreenWrapper scrollable>
      <View style={styles.header}>
        <ThemedText variant="title">Learn</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          Choose your language path
        </ThemedText>
      </View>

      {/* Language Selector */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={LEARNABLE_LANGUAGES}
        keyExtractor={(l) => l.id}
        contentContainerStyle={styles.langList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.langChip,
              {
                backgroundColor:
                  item.id === selectedLanguage ? theme.primary : theme.card,
                borderColor: theme.border,
              },
            ]}
            onPress={() => setLanguage(item.id)}
          >
            <ThemedText
              variant="label"
              style={{ color: item.id === selectedLanguage ? '#FFF' : theme.text }}
            >
              {item.nativeName}
            </ThemedText>
            <ThemedText
              variant="caption"
              style={{ color: item.id === selectedLanguage ? '#FFF' : theme.textMuted }}
            >
              {item.name}
            </ThemedText>
          </TouchableOpacity>
        )}
      />

      {/* Selected language header */}
      <ThemedCard style={styles.selectedCard}>
        <ThemedText variant="subtitle">
          {selectedLang?.name || 'Hindi'} · {selectedLang?.script}
        </ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          {selectedLang?.nativeName}
        </ThemedText>
      </ThemedCard>

      {/* Skill Tree */}
      <ThemedText variant="subtitle" style={styles.sectionTitle}>
        Skill Tree
      </ThemedText>
      <View style={styles.skillGrid}>
        {SKILL_TREE.map((skill) => (
          <TouchableOpacity
            key={skill.id}
            disabled={!skill.unlocked}
            onPress={() => skill.unlocked && addXP(skill.xpReward)}
            style={[
              styles.skillNode,
              {
                backgroundColor: skill.unlocked ? theme.primary : theme.surface,
                borderColor: skill.unlocked ? theme.primary : theme.border,
                opacity: skill.unlocked ? 1 : 0.5,
              },
            ]}
          >
            <ThemedText variant="title">{skill.icon}</ThemedText>
            <ThemedText
              variant="label"
              style={{ color: skill.unlocked ? '#FFF' : theme.textMuted, textAlign: 'center' }}
            >
              {skill.title}
            </ThemedText>
            <ThemedText
              variant="caption"
              style={{ color: skill.unlocked ? '#FFE0B2' : theme.textMuted }}
            >
              +{skill.xpReward} XP
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  langList: { paddingHorizontal: 16, gap: 8, paddingBottom: 12 },
  langChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 80,
  },
  selectedCard: { marginHorizontal: 16, marginBottom: 8 },
  sectionTitle: { paddingHorizontal: 16, marginBottom: 12, marginTop: 8 },
  skillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
    paddingBottom: 20,
  },
  skillNode: {
    width: '46%',
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
});
