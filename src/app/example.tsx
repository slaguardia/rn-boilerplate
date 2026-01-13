import { View, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { Button, Card, Text } from 'heroui-native';
import { Heart, Star, Zap } from 'lucide-react-native';
import { ScreenScrollView } from '@/components/ScreenScrollView';

export default function ExampleScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const iconColor = isDark ? '#e4e4e7' : '#111';

  return (
    <ScreenScrollView>
      <Stack.Screen options={{ title: 'Example' }} />

      <View className="p-4 gap-4">
        <Text className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          UI Components
        </Text>

        {/* Button variants */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-3">
          <Text className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Buttons
          </Text>
          <View className="flex-row gap-2 flex-wrap">
            <Button>
              <Text>Primary</Text>
            </Button>
            <Button variant="secondary">
              <Text>Secondary</Text>
            </Button>
            <Button variant="outline">
              <Text>Outline</Text>
            </Button>
            <Button variant="ghost">
              <Text>Ghost</Text>
            </Button>
          </View>
        </Card>

        {/* Icons */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-3">
          <Text className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Icons (Lucide)
          </Text>
          <View className="flex-row gap-4 items-center">
            <Heart size={24} color={iconColor} />
            <Star size={24} color={iconColor} />
            <Zap size={24} color={iconColor} />
          </View>
        </Card>

        {/* Dark mode */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-2">
          <Text className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Color Scheme
          </Text>
          <Text className="text-zinc-900 dark:text-zinc-100">
            Current: {isDark ? 'Dark' : 'Light'}
          </Text>
        </Card>
      </View>
    </ScreenScrollView>
  );
}
