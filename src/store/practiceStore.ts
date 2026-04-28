import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SRSCard {
  id: string;
  languageId: string;
  front: string;
  back: string;
  transliteration?: string;
  topic: string;
  repetitions: number;
  interval: number;
  easeFactor: number;
  dueAt: number;
  lapses: number;
}

const STORAGE_KEY = '@bhaasha_practice';

interface PracticeState {
  cards: SRSCard[];
  addCard: (card: SRSCard) => void;
  reviewCard: (id: string, quality: number) => void;
  getDueCards: (languageId?: string) => SRSCard[];
  hydrate: () => Promise<void>;
}

function sm2(card: SRSCard, quality: number): SRSCard {
  // quality: 0-5 (0-2 = forgot, 3-5 = remembered)
  const q = Math.min(5, Math.max(0, quality));
  let { repetitions, interval, easeFactor } = card;
  if (q < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  }
  easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  const lapses = q < 3 ? card.lapses + 1 : card.lapses;
  const dueAt = Date.now() + interval * 86400000;
  return { ...card, repetitions, interval, easeFactor, dueAt, lapses };
}

export const usePracticeStore = create<PracticeState>((set, get) => ({
  cards: [],

  addCard: (card) => {
    const cards = [...get().cards, card];
    set({ cards });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  },

  reviewCard: (id, quality) => {
    const cards = get().cards.map((c) => (c.id === id ? sm2(c, quality) : c));
    set({ cards });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  },

  getDueCards: (languageId) => {
    const now = Date.now();
    return get().cards.filter(
      (c) => c.dueAt <= now && (!languageId || c.languageId === languageId),
    );
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) set({ cards: JSON.parse(raw) });
    } catch {}
  },
}));
