# CLAUDE.md - Project Guidance

## Project Overview

A lightweight React Native boilerplate using Expo 54, Expo Router 6, and modern tooling.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React Native 0.81 + Expo 54 |
| Routing | Expo Router 6 (file-based) |
| Language | TypeScript 5.8 (strict mode) |
| UI Library | heroui-native |
| Icons | lucide-react-native |
| Styling | uniwind (Tailwind-like utilities) |
| State | @tanstack/react-query |
| Storage | @react-native-async-storage |

## Project Structure

```
src/
├── app/                    # Expo Router file-based routes
│   ├── _layout.tsx         # Root layout with providers
│   ├── index.tsx           # Home screen
│   └── [screen].tsx        # Additional screens
├── components/             # Shared UI components
├── hooks/                  # Custom hooks
└── utils/                  # Utility functions
```

## Commands

```bash
npm start              # Start Expo dev server
npm run start:tunnel   # Start with tunnel (device testing)
npm run lint           # Run ESLint
npm run typecheck      # TypeScript checks
```

## Key Patterns

### Dark Mode

The app supports system dark mode via uniwind's `dark:` prefix:

```tsx
<View className="bg-white dark:bg-zinc-800" />
<Text className="text-zinc-900 dark:text-zinc-100" />
```

**Icon colors** must use the `color` prop (className doesn't work):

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
