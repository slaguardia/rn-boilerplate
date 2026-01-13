# rn-boilerplate

A modern, lightweight React Native boilerplate with Expo 54 and best-in-class tooling.

## Tech Stack

| Category | Choice | Why |
|----------|--------|-----|
| **Framework** | React Native 0.81 + Expo 54 | Latest stable, New Architecture enabled |
| **Routing** | Expo Router 6 | File-based, typed routes, deep linking built-in |
| **Language** | TypeScript 5.8 | Strict mode for type safety |
| **UI Library** | heroui-native | Modern components, dark mode, accessible |
| **Icons** | lucide-react-native | Tree-shakeable, consistent design |
| **Styling** | uniwind | Tailwind-like utilities, faster than NativeWind |
| **Server State** | @tanstack/react-query v5 | Caching, background refetch, mutations |
| **Client State** | Zustand v5 | Minimal API, no boilerplate, TS-first |
| **Storage** | react-native-mmkv | 30x faster than AsyncStorage |
| **Linting** | Biome | Faster than ESLint+Prettier, all-in-one |
| **Haptics** | expo-haptics | Native tactile feedback |
| **Deep Links** | expo-linking | URL handling, universal links |
| **Dev Builds** | expo-dev-client | Custom native modules support |

### Peer Dependencies (Required by heroui-native)

These are required and should not be removed:
- `react-native-reanimated` - Animations
- `react-native-worklets` - Worklet runtime
- `@gorhom/bottom-sheet` - Bottom sheets
- `tailwind-merge` - Class merging
- `tailwind-variants` - Variant API

## Stripping Down

This boilerplate is intentionally comprehensive. Remove what you don't need:

| If you don't need... | Remove |
|---------------------|--------|
| Global state | `src/stores/`, `zustand` from package.json |
| Haptic feedback | `src/lib/haptics.ts`, `expo-haptics` from package.json |
| Deep linking | `expo-linking` from package.json |
| Custom dev builds | `expo-dev-client` from package.json |
| Bottom sheets | Keep `@gorhom/bottom-sheet` (heroui peer dep) |
| Server state | `@tanstack/react-query` from package.json, remove from `_layout.tsx` |

**Minimum viable setup:** Keep only Expo, Expo Router, heroui-native, uniwind, lucide, and MMKV.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Start with dev client (for native modules)
npm run start:dev

# Start with tunnel (for device testing)
npm run start:tunnel
```

## Project Structure

```
src/
├── app/              # Expo Router pages
│   ├── _layout.tsx   # Root layout (providers)
│   ├── index.tsx     # Home screen
│   └── example.tsx   # Example components
├── components/       # Shared UI components
├── hooks/            # Custom React hooks
├── lib/              # Utilities (storage, haptics)
└── stores/           # Zustand stores
```

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run start:dev` | Start with dev client |
| `npm run start:tunnel` | Start with tunnel |
| `npm run lint` | Lint with Biome |
| `npm run lint:fix` | Lint and fix |
| `npm run format` | Format with Biome |
| `npm run check` | Lint + format + organize imports |
| `npm run typecheck` | TypeScript checks |

## Setup Checklist

Before running:

1. **Add assets** to `assets/`:
   - `icon.png` (1024x1024)
   - `splash-icon.png` (200x200)
   - `adaptive-icon.png` (1024x1024)
   - `favicon.png` (48x48)

2. **Update identifiers** in `app.json`:
   - `expo.ios.bundleIdentifier`
   - `expo.android.package`
   - `expo.scheme` (for deep linking)

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Implementation guidance
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) - App structure & data flow
- [docs/UI_PATTERNS.md](./docs/UI_PATTERNS.md) - Gestures, navigation, components
