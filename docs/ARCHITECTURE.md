# Architecture

## Overview

This boilerplate uses a file-based routing architecture with Expo Router. The app is structured around:

1. **File-based Routes** - Pages defined by file location in `src/app/`
2. **Component Library** - Shared components in `src/components/`
3. **React Query** - Server state and async operations
4. **Zustand** - Client-side global state
5. **MMKV** - Fast synchronous storage (30x faster than AsyncStorage)

## Directory Structure

```
src/
├── app/                    # Routes (file-based)
│   ├── _layout.tsx         # Root layout (providers, navigation config)
│   ├── index.tsx           # / (home)
│   ├── [id].tsx            # /:id (dynamic route)
│   └── nested/
│       └── page.tsx        # /nested/page
├── components/             # Shared UI components
│   ├── ScreenScrollView.tsx
│   └── index.ts            # Barrel export
├── hooks/                  # Custom React hooks
│   ├── useColors.ts
│   └── index.ts
├── lib/                    # Utilities
│   ├── storage.ts          # MMKV storage helpers
│   ├── haptics.ts          # Haptic feedback
│   └── index.ts
├── stores/                 # Zustand stores
│   ├── useAppStore.ts      # Global app state
│   └── index.ts
└── utils/                  # Pure utility functions
```

## Routing

### File Conventions

| File | Route |
|------|-------|
| `app/index.tsx` | `/` |
| `app/about.tsx` | `/about` |
| `app/user/[id].tsx` | `/user/:id` |
| `app/(tabs)/_layout.tsx` | Tab navigator group |

### Navigation

```tsx
import { Link, router } from 'expo-router';

// Declarative
<Link href="/about">Go to About</Link>

// Imperative
router.push('/user/123');
router.back();
router.replace('/');
```

### Screen Options

Set per-screen options via `Stack.Screen`:

```tsx
export default function MyScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Page Title',
          headerRight: () => <Button />,
        }}
      />
      {/* content */}
    </>
  );
}
```

## State Management

### When to Use What

| State Type | Solution | Example |
|------------|----------|---------|
| Server/async data | React Query | API calls, async storage |
| Global client state | Zustand | User preferences, UI state |
| Component state | useState | Form inputs, local toggles |
| Derived state | useMemo | Computed values |

### React Query (Server State)

For async operations and data that needs caching:

```tsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Read
const { data, isLoading } = useQuery({
  queryKey: ['items'],
  queryFn: fetchItems,
});

// Write
const queryClient = useQueryClient();
const mutation = useMutation({
  mutationFn: createItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['items'] });
  },
});
```

### Zustand (Global Client State)

For app-wide state that persists to MMKV:

```tsx
import { useAppStore } from '@/stores';

// Read state (with selector for performance)
const isComplete = useAppStore((s) => s.onboardingComplete);

// Write state
const setComplete = useAppStore((s) => s.setOnboardingComplete);
setComplete(true);
```

Add new state in `src/stores/useAppStore.ts`:

```tsx
interface AppState {
  // Add new state
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: AppState['theme']) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'app-store', storage: createJSONStorage(() => mmkvStorage) }
  )
);
```

### Component State

For local component state:

```tsx
const [isOpen, setIsOpen] = useState(false);
```

## Data Flow

```
┌─────────────────────────────────────────────────────┐
│                    App Layout                        │
│  ┌─────────────────────────────────────────────────┐│
│  │ GestureHandlerRootView                          ││
│  │  ┌─────────────────────────────────────────────┐││
│  │  │ SafeAreaProvider                            │││
│  │  │  ┌─────────────────────────────────────────┐│││
│  │  │  │ QueryClientProvider                     ││││
│  │  │  │  ┌─────────────────────────────────────┐││││
│  │  │  │  │ Stack Navigator                     │││││
│  │  │  │  │  └─ Screens (file-based)            │││││
│  │  │  │  └─────────────────────────────────────┘││││
│  │  │  └─────────────────────────────────────────┘│││
│  │  └─────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘

Zustand stores are accessed directly (no provider needed)
MMKV storage is synchronous and global
```

## Persistence

### MMKV (Recommended)

Use MMKV for all persistence - it's synchronous and much faster:

```tsx
import { appStorage } from '@/lib/storage';

// Simple values (synchronous!)
appStorage.setString('token', 'abc123');
const token = appStorage.getString('token');

// Objects
appStorage.setObject('user', { id: 1, name: 'John' });
const user = appStorage.getObject<User>('user');

// Delete
appStorage.delete('token');
```

### With React Query

Combine MMKV with React Query for cached async data:

```tsx
const { data } = useQuery({
  queryKey: ['settings'],
  queryFn: () => appStorage.getObject<Settings>('settings') ?? defaultSettings,
});

const mutation = useMutation({
  mutationFn: (settings: Settings) => {
    appStorage.setObject('settings', settings);
    return settings;
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['settings'] });
  },
});
```

## Adding Features

### New Screen

1. Create file in `src/app/`:
   ```tsx
   // src/app/new-screen.tsx
   export default function NewScreen() {
     return <View />;
   }
   ```

2. Navigate to it:
   ```tsx
   <Link href="/new-screen">Go</Link>
   ```

### New Component

1. Create in `src/components/`:
   ```tsx
   // src/components/MyComponent.tsx
   export function MyComponent() { ... }
   ```

2. Export from barrel:
   ```tsx
   // src/components/index.ts
   export { MyComponent } from './MyComponent';
   ```

### New Hook

1. Create in `src/hooks/`:
   ```tsx
   // src/hooks/useMyHook.ts
   export function useMyHook() { ... }
   ```

2. Export from barrel:
   ```tsx
   // src/hooks/index.ts
   export { useMyHook } from './useMyHook';
   ```

### New Zustand Store

1. Create in `src/stores/`:
   ```tsx
   // src/stores/useMyStore.ts
   import { create } from 'zustand';

   interface MyState {
     count: number;
     increment: () => void;
   }

   export const useMyStore = create<MyState>((set) => ({
     count: 0,
     increment: () => set((s) => ({ count: s.count + 1 })),
   }));
   ```

2. Export from barrel:
   ```tsx
   // src/stores/index.ts
   export { useMyStore } from './useMyStore';
   ```
