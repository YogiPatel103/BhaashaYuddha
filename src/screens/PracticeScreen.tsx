import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ThemedText } from '../components/ThemedText';
import { ThemedCard } from '../components/ThemedCard';
import { useTheme } from '../theme/ThemeContext';
import { usePracticeStore, type SRSCard } from '../store/practiceStore';

const SAMPLE_CARDS: SRSCard[] = [
  {
    id: '1',
    languageId: 'hi',
    front: 'नमस्ते',
    back: 'Hello / Namaste',
    transliteration: 'Namaste',
    topic: 'Greetings',
    repetitions: 0,
    interval: 1,
    easeFactor: 2.5,
    dueAt: Date.now() - 1000,
    lapses: 0,
  },
  {
    id: '2',
    languageId: 'hi',
    front: 'धन्यवाद',
    back: 'Thank You',
    transliteration: 'Dhanyavaad',
    topic: 'Greetings',
    repetitions: 0,
    interval: 1,
    easeFactor: 2.5,
    dueAt: Date.now() - 1000,
    lapses: 0,
  },
];

export function PracticeScreen() {
  const { theme } = useTheme();
  const { reviewCard } = usePracticeStore();
  const [cards] = useState<SRSCard[]>(SAMPLE_CARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = cards[index];

  const handleReview = (quality: number) => {
    if (current) reviewCard(current.id, quality);
    setFlipped(false);
    setIndex((i) => Math.min(i + 1, cards.length - 1));
  };

  if (!current || index >= cards.length) {
    return (
      <ScreenWrapper>
        <View style={styles.doneContainer}>
          <ThemedText variant="title">🎉</ThemedText>
          <ThemedText variant="subtitle" style={{ marginTop: 12 }}>
            Session Complete!
          </ThemedText>
          <ThemedText variant="caption" color={theme.textMuted}>
            All cards reviewed
          </ThemedText>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <ThemedText variant="title">📚 Practice</ThemedText>
        <ThemedText variant="caption" color={theme.textMuted}>
          {index + 1} / {cards.length}
        </ThemedText>
      </View>

      {/* Card */}
      <TouchableOpacity style={styles.cardWrapper} onPress={() => setFlipped((f) => !f)}>
        <ThemedCard style={styles.flashcard} elevated>
          <ThemedText variant="caption" color={theme.textMuted} style={{ marginBottom: 8 }}>
            {flipped ? 'Translation' : 'Tap to reveal'}
          </ThemedText>
          <ThemedText
            variant="title"
            style={{ fontSize: 36, textAlign: 'center', color: theme.primary }}
          >
            {flipped ? current.back : current.front}
          </ThemedText>
          {flipped && current.transliteration && (
            <ThemedText
              variant="caption"
              color={theme.textMuted}
              style={{ marginTop: 8, fontStyle: 'italic' }}
            >
              {current.transliteration}
            </ThemedText>
          )}
        </ThemedCard>
      </TouchableOpacity>

      {/* Review Buttons */}
      {flipped && (
        <View style={styles.reviewButtons}>
          <TouchableOpacity
            style={[styles.reviewBtn, { backgroundColor: '#EF4444' }]}
            onPress={() => handleReview(1)}
          >
            <ThemedText variant="label" style={{ color: '#FFF' }}>
              ← Review Again
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.reviewBtn, { backgroundColor: '#22C55E' }]}
            onPress={() => handleReview(4)}
          >
            <ThemedText variant="label" style={{ color: '#FFF' }}>
              Got it ✓ →
            </ThemedText>
          </TouchableOpacity>
        </View>
      )}

      <ThemedText
        variant="caption"
        color={theme.textMuted}
        style={{ textAlign: 'center', marginTop: 16 }}
      >
        Topic: {current.topic} · Lapses: {current.lapses}
      </ThemedText>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, paddingBottom: 8 },
  cardWrapper: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  flashcard: {
    width: '100%',
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  reviewButtons: { flexDirection: 'row', gap: 12, paddingHorizontal: 24, paddingBottom: 24 },
  reviewBtn: { flex: 1, borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  doneContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
