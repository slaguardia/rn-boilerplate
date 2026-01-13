# Architecture

## Overview

This boilerplate uses a file-based routing architecture with Expo Router. The app is structured around:

1. **File-based Routes** - Pages defined by file location in `src/app/`
2. **Component Library** - Shared components in `src/components/`
3. **React Query** - Server state and async operations
4. **Local Storage** - Persistence via AsyncStorage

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

### React Query

Used for async state (API calls, storage):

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

### Local State

For simple component state, use `useState`:

```tsx
const [isOpen, setIsOpen] = useState(false);
```

### Global State

For app-wide state, create a context:

```tsx
// src/contexts/AppContext.tsx
const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(initialState);
  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
}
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
```

## Persistence

Use AsyncStorage for local persistence:

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save
await AsyncStorage.setItem('key', JSON.stringify(data));

// Load
const raw = await AsyncStorage.getItem('key');
const data = raw ? JSON.parse(raw) : null;
```

Wrap in React Query for caching:

```tsx
const { data } = useQuery({
  queryKey: ['settings'],
  queryFn: async () => {
    const raw = await AsyncStorage.getItem('settings');
    return raw ? JSON.parse(raw) : defaultSettings;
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
