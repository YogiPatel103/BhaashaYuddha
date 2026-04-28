import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MAX_HEARTS = 5;
const STORAGE_KEY = '@bhaasha_learn';

interface LearnState {
  xp: number;
  hearts: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  selectedLanguage: string | null;
  addXP: (amount: number) => void;
  loseHeart: () => void;
  restoreHearts: () => void;
  updateStreak: () => void;
  setLanguage: (id: string) => void;
  hydrate: () => Promise<void>;
}

export const useLearnStore = create<LearnState>((set, get) => ({
  xp: 0,
  hearts: MAX_HEARTS,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  selectedLanguage: 'hi',

  addXP: (amount) => {
    const newXp = get().xp + amount;
    set({ xp: newXp });
    get().updateStreak();
    persist(get());
  },

  loseHeart: () => {
    const hearts = Math.max(0, get().hearts - 1);
    set({ hearts });
    persist(get());
  },

  restoreHearts: () => {
    set({ hearts: MAX_HEARTS });
    persist(get());
  },

  updateStreak: () => {
    const today = new Date().toISOString().split('T')[0];
    const { lastActiveDate, streak, longestStreak } = get();
    if (lastActiveDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const newStreak = lastActiveDate === yesterday ? streak + 1 : 1;
    const newLongest = Math.max(newStreak, longestStreak);
    set({ streak: newStreak, longestStreak: newLongest, lastActiveDate: today });
    persist(get());
  },

  setLanguage: (id) => {
    set({ selectedLanguage: id });
    persist(get());
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        set(saved);
      }
    } catch {}
  },
}));

function persist(state: LearnState) {
  const { xp, hearts, streak, longestStreak, lastActiveDate, selectedLanguage } = state;
  AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ xp, hearts, streak, longestStreak, lastActiveDate, selectedLanguage }),
  );
}
