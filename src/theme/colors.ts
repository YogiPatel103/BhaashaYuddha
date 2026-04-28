export const ACCENT_COLORS = {
  saffron: '#FF6B00',
  teal: '#007B7F',
  ivory: '#FFFFF0',
  gold: '#FFD700',
  maroon: '#800000',
  primary: '#FF6B00',
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
};

export const LIGHT_THEME = {
  id: 'light' as const,
  background: '#FFFFFF',
  card: '#F5F5F5',
  surface: '#EEEEEE',
  text: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',
  border: '#E0E0E0',
  tabBar: '#FFFFFF',
  tabBarBorder: '#E0E0E0',
  ...ACCENT_COLORS,
};

export const DARK_THEME = {
  id: 'dark' as const,
  background: '#121212',
  card: '#1E1E1E',
  surface: '#2A2A2A',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textMuted: '#777777',
  border: '#333333',
  tabBar: '#1A1A1A',
  tabBarBorder: '#333333',
  ...ACCENT_COLORS,
};

export const NIGHT_SKY_THEME = {
  id: 'nightSky' as const,
  background: '#0B1A33',
  card: '#102040',
  surface: '#152847',
  text: '#E8F0FF',
  textSecondary: '#A0B4CC',
  textMuted: '#6080A0',
  border: '#1E3A5F',
  tabBar: '#0B1A33',
  tabBarBorder: '#1E3A5F',
  ...ACCENT_COLORS,
};

export type ThemeId = 'light' | 'dark' | 'nightSky';

export interface ThemeColors {
  id: ThemeId;
  background: string;
  card: string;
  surface: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  tabBar: string;
  tabBarBorder: string;
  saffron: string;
  teal: string;
  ivory: string;
  gold: string;
  maroon: string;
  primary: string;
  success: string;
  error: string;
  warning: string;
}

export const THEMES: Record<ThemeId, ThemeColors> = {
  light: LIGHT_THEME,
  dark: DARK_THEME,
  nightSky: NIGHT_SKY_THEME,
};

export const THEME_LABELS: Record<ThemeId, string> = {
  light: '☀️ Light',
  dark: '🌑 Dark',
  nightSky: '🌌 Night Sky',
};
