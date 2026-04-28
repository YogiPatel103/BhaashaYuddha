import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@bhaasha_settings';

interface SettingsState {
  notificationsEnabled: boolean;
  reminderTime: string;
  soundEnabled: boolean;
  micEnabled: boolean;
  dailyXpGoal: 10 | 20 | 30 | 50;
  isOffline: boolean;
  downloadedPacks: string[];
  downloadProgress: Record<string, number>;
  setNotifications: (enabled: boolean) => void;
  setReminderTime: (time: string) => void;
  setSound: (enabled: boolean) => void;
  setMic: (enabled: boolean) => void;
  setDailyXpGoal: (goal: 10 | 20 | 30 | 50) => void;
  setOffline: (offline: boolean) => void;
  startDownload: (langId: string) => void;
  completeDownload: (langId: string) => void;
  hydrate: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  notificationsEnabled: true,
  reminderTime: '08:00',
  soundEnabled: true,
  micEnabled: true,
  dailyXpGoal: 20,
  isOffline: false,
  downloadedPacks: [],
  downloadProgress: {},

  setNotifications: (enabled) => { set({ notificationsEnabled: enabled }); persist(get()); },
  setReminderTime: (time) => { set({ reminderTime: time }); persist(get()); },
  setSound: (enabled) => { set({ soundEnabled: enabled }); persist(get()); },
  setMic: (enabled) => { set({ micEnabled: enabled }); persist(get()); },
  setDailyXpGoal: (goal) => { set({ dailyXpGoal: goal }); persist(get()); },
  setOffline: (offline) => set({ isOffline: offline }),

  startDownload: (langId) => {
    set((s) => ({ downloadProgress: { ...s.downloadProgress, [langId]: 0 } }));
    // Simulate download progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      set((s) => ({ downloadProgress: { ...s.downloadProgress, [langId]: progress } }));
      if (progress >= 100) {
        clearInterval(interval);
        get().completeDownload(langId);
      }
    }, 300);
  },

  completeDownload: (langId) => {
    set((s) => ({
      downloadedPacks: [...s.downloadedPacks, langId],
      downloadProgress: Object.fromEntries(
        Object.entries(s.downloadProgress).filter(([k]) => k !== langId),
      ),
    }));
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

function persist(state: SettingsState) {
  const {
    notificationsEnabled, reminderTime, soundEnabled, micEnabled, dailyXpGoal, downloadedPacks,
  } = state;
  AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      notificationsEnabled, reminderTime, soundEnabled, micEnabled, dailyXpGoal, downloadedPacks,
    }),
  );
}
