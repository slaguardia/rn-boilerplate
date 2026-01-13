# rn-boilerplate

A lightweight React Native boilerplate with Expo 54, Expo Router 6, HeroUI, and modern tooling.

## Tech Stack

- **React Native 0.81** + **Expo 54**
- **Expo Router 6** - File-based routing
- **TypeScript 5.8** - Strict mode
- **heroui-native** - UI components
- **lucide-react-native** - Icons
- **uniwind** - Tailwind-like styling
- **@tanstack/react-query** - State management
- **react-native-reanimated** - Animations

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Start with tunnel (for device testing)
npm run start:tunnel
```

## Project Structure

```
src/
├── app/          # Expo Router pages
├── components/   # Shared components
├── hooks/        # Custom hooks
└── utils/        # Utilities
```

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Implementation guidance
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) - App structure & data flow
- [docs/UI_PATTERNS.md](./docs/UI_PATTERNS.md) - Gestures, navigation, components

## Setup Checklist

Before running the app:

1. Add asset images to `assets/`:
   - `icon.png` (1024x1024)
   - `splash-icon.png` (200x200)
   - `adaptive-icon.png` (1024x1024)
   - `favicon.png` (48x48)

2. Update bundle identifiers in `app.json`:
   - `expo.ios.bundleIdentifier`
   - `expo.android.package`

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run start:tunnel` | Start with tunnel |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript checks |
