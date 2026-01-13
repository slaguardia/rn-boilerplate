# UI Patterns

## Component Library

### HeroUI Native

Primary UI library for buttons, cards, inputs, and more.

```tsx
import { Button, Card, Text, Input } from 'heroui-native';

<Button variant="primary">Click Me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

<Card className="p-4 bg-white dark:bg-zinc-800">
  <Text>Card content</Text>
</Card>

<Input placeholder="Enter text..." />
```

### Icons

Use Lucide React Native for icons:

```tsx
import { Home, Settings, ChevronRight } from 'lucide-react-native';
import { useColors } from '@/hooks';

const { icon, iconMuted } = useColors();

<Home size={24} color={icon} />
<Settings size={20} color={iconMuted} />
```

**Important:** Icons don't accept className for colors. Use the `color` prop.

---

## Styling

### Uniwind (Tailwind-like)

Use className with Tailwind syntax:

```tsx
<View className="flex-1 p-4 bg-zinc-50 dark:bg-zinc-900" />
<Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100" />
```

### Dark Mode

Prefix dark mode styles with `dark:`:

```tsx
// Light: white, Dark: zinc-800
<Card className="bg-white dark:bg-zinc-800" />

// Light: zinc-900 text, Dark: zinc-100 text
<Text className="text-zinc-900 dark:text-zinc-100" />

// Inverted (FABs, accent buttons)
<Button className="bg-zinc-900 dark:bg-zinc-100" />
```

### Color Palette

| Use Case | Light | Dark |
|----------|-------|------|
| Background | `bg-zinc-50` | `bg-zinc-900` |
| Card | `bg-white` | `bg-zinc-800` |
| Primary text | `text-zinc-900` | `text-zinc-100` |
| Secondary text | `text-zinc-600` | `text-zinc-400` |
| Muted text | `text-zinc-500` | `text-zinc-400` |
| Border | `border-zinc-200` | `border-zinc-700` |

---

## Navigation Patterns

### Stack Navigation

Default navigation with header:

```tsx
// In screen
<Stack.Screen
  options={{
    title: 'Page Title',
    headerBackTitle: 'Back',
  }}
/>
```

### Custom Header Actions

```tsx
<Stack.Screen
  options={{
    headerRight: () => (
      <Button variant="ghost" onPress={handleSave}>
        <Text>Save</Text>
      </Button>
    ),
  }}
/>
```

### Tab Navigation

Create a tab group with `(tabs)` folder:

```
app/
├── (tabs)/
│   ├── _layout.tsx    # Tab navigator
│   ├── index.tsx      # First tab
│   └── settings.tsx   # Second tab
```

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Home, Settings } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <Settings color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
```

---

## Gestures

### Gesture Handler Setup

Already configured in root layout via `GestureHandlerRootView`.

### Pressable with Feedback

```tsx
import { Pressable } from 'react-native';

<Pressable
  onPress={handlePress}
  className="active:opacity-70"
>
  <Text>Tap me</Text>
</Pressable>
```

### Swipe Actions

Use `react-native-gesture-handler` for swipe gestures:

```tsx
import { Swipeable } from 'react-native-gesture-handler';

<Swipeable
  renderRightActions={() => (
    <Button onPress={handleDelete}>Delete</Button>
  )}
>
  <Card>Swipe me</Card>
</Swipeable>
```

---

## Bottom Sheets

HeroUI includes bottom sheet support via `@gorhom/bottom-sheet`:

```tsx
import BottomSheet from '@gorhom/bottom-sheet';
import { useRef, useMemo } from 'react';

const bottomSheetRef = useRef<BottomSheet>(null);
const snapPoints = useMemo(() => ['25%', '50%'], []);

<BottomSheet
  ref={bottomSheetRef}
  snapPoints={snapPoints}
  enablePanDownToClose
>
  <View className="p-4">
    <Text>Sheet content</Text>
  </View>
</BottomSheet>
```

---

## Screen Patterns

### Basic Screen

```tsx
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { Text } from 'heroui-native';
import { ScreenScrollView } from '@/components';

export default function BasicScreen() {
  return (
    <ScreenScrollView>
      <Stack.Screen options={{ title: 'Title' }} />
      <View className="p-4">
        <Text>Content</Text>
      </View>
    </ScreenScrollView>
  );
}
```

### List Screen

```tsx
import { FlatList, View } from 'react-native';
import { Text, Card } from 'heroui-native';

export default function ListScreen() {
  return (
    <FlatList
      className="flex-1 bg-zinc-50 dark:bg-zinc-900"
      contentContainerClassName="p-4 gap-2"
      data={items}
      renderItem={({ item }) => (
        <Card className="p-4 bg-white dark:bg-zinc-800">
          <Text>{item.title}</Text>
        </Card>
      )}
    />
  );
}
```

### Form Screen

```tsx
import { View } from 'react-native';
import { Button, Input, Text } from 'heroui-native';
import { ScreenScrollView } from '@/components';

export default function FormScreen() {
  const [value, setValue] = useState('');

  return (
    <ScreenScrollView>
      <View className="p-4 gap-4">
        <View className="gap-2">
          <Text className="text-sm font-medium">Label</Text>
          <Input
            value={value}
            onChangeText={setValue}
            placeholder="Enter value..."
          />
        </View>
        <Button onPress={handleSubmit}>
          <Text>Submit</Text>
        </Button>
      </View>
    </ScreenScrollView>
  );
}
```

---

## Loading & Empty States

### Loading

```tsx
import { ActivityIndicator, View } from 'react-native';

if (isLoading) {
  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator size="large" />
    </View>
  );
}
```

### Empty State

```tsx
import { View } from 'react-native';
import { Text } from 'heroui-native';
import { Inbox } from 'lucide-react-native';

<View className="flex-1 items-center justify-center p-8 gap-4">
  <Inbox size={48} color="#a1a1aa" />
  <Text className="text-zinc-500 text-center">
    No items yet
  </Text>
</View>
```
