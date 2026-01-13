# CLAUDE.md - Project Guidance

## Project Overview

A modern React Native boilerplate using Expo 54, Expo Router 6, and best-in-class tooling.

## Tech Stack

| Category | Choice | Why |
|----------|--------|-----|
| **Framework** | React Native 0.81 + Expo 54 | Latest stable, New Architecture enabled |
| **Routing** | Expo Router 6 | File-based, typed routes, deep linking |
| **Language** | TypeScript 5.8 | Strict mode |
| **UI Library** | heroui-native | Components, dark mode, accessible |
| **Icons** | lucide-react-native | Tree-shakeable |
| **Styling** | uniwind | Tailwind-like, fast |
| **Server State** | @tanstack/react-query v5 | Async state |
| **Client State** | Zustand v5 | Simple global state |
| **Storage** | react-native-mmkv | 30x faster than AsyncStorage |
| **Linting** | Biome | Faster than ESLint+Prettier |
| **Haptics** | expo-haptics | Tactile feedback |
| **Deep Links** | expo-linking | URL handling |

## Project Structure

```
src/
├── app/                    # Expo Router file-based routes
│   ├── _layout.tsx         # Root layout with providers
│   ├── index.tsx           # Home screen
│   └── [screen].tsx        # Additional screens
├── components/             # Shared UI components
├── hooks/                  # Custom hooks
├── lib/                    # Utilities
│   ├── storage.ts          # MMKV storage
│   └── haptics.ts          # Haptic feedback
├── stores/                 # Zustand stores
│   └── useAppStore.ts      # Global app state
└── utils/                  # Pure functions
```

## Commands

```bash
npm start              # Start Expo dev server
npm run start:dev      # Start with dev client
npm run start:tunnel   # Start with tunnel
npm run lint           # Lint with Biome
npm run check          # Lint + format + organize imports
npm run typecheck      # TypeScript checks
```

## Key Patterns

### Storage (MMKV)

Use MMKV for all persistence - it's synchronous and 30x faster than AsyncStorage:

```tsx
import { appStorage } from '@/lib/storage';

// Simple values
appStorage.setString('key', 'value');
const value = appStorage.getString('key');

// Objects (auto JSON serialization)
appStorage.setObject('user', { name: 'John' });
const user = appStorage.getObject<User>('user');
```

### Global State (Zustand)

Use Zustand for client-side global state. It persists to MMKV automatically:

```tsx
import { useAppStore } from '@/stores';

// In component
const onboardingComplete = useAppStore((s) => s.onboardingComplete);
const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
```

Add new state in `src/stores/useAppStore.ts`.

### Haptic Feedback

Use haptics for tactile feedback on interactions:

```tsx
import { haptics } from '@/lib/haptics';

<Button onPress={() => {
  haptics.medium();
  doSomething();
}}>
  Tap Me
</Button>

// Available: light, medium, heavy, success, warning, error, selection
```

### Dark Mode

Use uniwind's `dark:` prefix for dark mode styles:

```tsx
<View className="bg-white dark:bg-zinc-800" />
<Text className="text-zinc-900 dark:text-zinc-100" />
```

**Icon colors** must use the `color` prop:

```tsx
import { useColors } from '@/hooks';

const { icon, iconMuted } = useColors();
<ChevronLeft size={24} color={icon} />
```

### Screen Layout

Use `ScreenScrollView` for consistent screen structure:

```tsx
import { ScreenScrollView } from '@/components';

export default function MyScreen() {
  return (
    <ScreenScrollView>
      <Stack.Screen options={{ title: 'My Screen' }} />
      {/* content */}
    </ScreenScrollView>
  );
}
```

### Path Aliases

Use `@/` to import from `src/`:

```tsx
import { ScreenScrollView } from '@/components';
import { useColors } from '@/hooks';
import { haptics } from '@/lib';
import { useAppStore } from '@/stores';
```

## Linting & Formatting

This project uses Biome (not ESLint). Run checks with:

```bash
npm run check    # Lint + format + organize imports (recommended)
npm run lint     # Lint only
npm run format   # Format only
```

## Required Peer Dependencies

These are required by heroui-native - do not remove:
- react-native-reanimated
- react-native-worklets
- @gorhom/bottom-sheet
- tailwind-merge
- tailwind-variants

## Documentation

| Document | Purpose |
|----------|---------|
| `CLAUDE.md` | Implementation guidance (this file) |
| `docs/ARCHITECTURE.md` | App structure, data flow, routing |
| `docs/UI_PATTERNS.md` | Gestures, navigation, components |
