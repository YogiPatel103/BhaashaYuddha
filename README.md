# BhaashaYuddha 🇮🇳

> **Published by Yogi Halai**

A mobile-first language learning app for all officially recognised Indian languages. Inspired by Duolingo, built with Expo (React Native) and Supabase.

## Features

- 📱 **5-Tab Navigation** — Home, Learn, Duel, Leaderboard, Profile
- 🌍 **22 Indian Languages** — Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Santali, Kashmiri, Nepali, Sindhi, Konkani, Dogri, Manipuri, Bodo, Sanskrit
- 🎮 **Game Modes** — Learn (skill tree), Practice (SM-2 spaced repetition), Duel (realtime 1v1)
- 🌗 **3 Themes** — Light, Dark, Night Sky (with "Published by Yogi Halai" watermark)
- 📵 **Offline Mode** — Auto-detected, banners, downloadable packs
- ❤️ **Lives/Hearts System** — 5 hearts per session
- 🔥 **Streak Tracking** — Daily streak counter
- ⭐ **XP & Levels** — Level 1–100 progression

## Tech Stack

- **Frontend**: React Native with [Expo](https://expo.dev/) (SDK 51) + TypeScript
- **Navigation**: `expo-router` (file-based routing)
- **State**: [Zustand](https://github.com/pmndrs/zustand)
- **Storage**: AsyncStorage (theme, streak, settings)
- **Backend**: [Supabase](https://supabase.com/) (Auth, DB, Realtime for Duels)
- **Offline**: `expo-network` for connectivity detection

## Project Structure

```
BhaashaYuddha/
├── app/                     # expo-router file-based routes
│   ├── _layout.tsx          # Root layout (ThemeProvider, hydration)
│   ├── index.tsx            # Redirect to /home
│   └── (tabs)/              # Bottom tab group
│       ├── _layout.tsx      # Tab bar configuration
│       ├── home.tsx
│       ├── learn.tsx
│       ├── duel.tsx
│       ├── leaderboard.tsx
│       └── profile.tsx
└── src/
    ├── constants/           # APP_NAME, APP_AUTHOR, etc.
    ├── data/                # languages.ts — all 22 Indian languages
    ├── theme/               # ThemeContext, colors (Light/Dark/Night Sky)
    ├── store/               # Zustand stores (learn, practice, settings)
    ├── screens/             # HomeScreen, LearnScreen, DuelScreen, etc.
    ├── components/          # WatermarkOverlay, OfflineBanner, ScreenWrapper, etc.
    ├── services/            # supabase.ts client
    └── utils/               # network.ts, xp.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- (Optional) Expo Go app on your phone

### Installation

```bash
# Clone the repo
git clone https://github.com/YogiPatel103/BhaashaYuddha.git
cd BhaashaYuddha

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your Supabase credentials
```

### Environment Variables

Create a `.env` file in the root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Note**: The app runs without Supabase credentials (Duel mode will be non-functional without them).

### Run the App

```bash
# Start Expo development server
npx expo start

# Run on Android emulator
npx expo start --android

# Run on iOS simulator
npx expo start --ios

# Run in web browser
npx expo start --web
```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Enable Authentication (Email/Password)
3. Run the SQL schema (coming soon in `supabase/schema.sql`)
4. Copy your project URL and anon key to `.env`

### Linting & Formatting

```bash
npm run lint      # ESLint
npm run format    # Prettier
```

## Themes

| Theme | Base | Cards | Notes |
|-------|------|-------|-------|
| Light | `#FFFFFF` | `#F5F5F5` | Default |
| Dark | `#121212` | `#1E1E1E` | |
| Night Sky | `#0B1A33` | `#102040` | Watermark "Published by Yogi Halai" on all screens |

## Roadmap / TODOs

- [ ] Full lesson exercise types (fill-in-blank, matching pairs, listening, speaking, script tracing)
- [ ] Complete Supabase Realtime duel lobby and matchmaking
- [ ] Friends system and friend requests
- [ ] Offline pack download via Supabase Storage
- [ ] Push notifications for daily reminders
- [ ] Level-up animations and confetti
- [ ] Audio playback for listening exercises (`expo-av`)
- [ ] Microphone input for speaking exercises
- [ ] Real authentication flow (sign up / sign in)
- [ ] Supabase database schema and migrations

## Branding

**BhaashaYuddha — Published by Yogi Halai**

In Night Sky mode, "Published by Yogi Halai" appears as a subtle watermark on every screen at ~15% opacity.

## Licence

MIT © 2026 YogiPatel103
