import { View, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { Button, Card } from 'heroui-native';
import { Heart, Star, Zap } from 'lucide-react-native';
import { AppText, ScreenScrollView } from '@/components';

export default function ExampleScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const iconColor = isDark ? '#e4e4e7' : '#111';

  return (
    <ScreenScrollView>
      <Stack.Screen options={{ title: 'Example' }} />

      <View className="p-4 gap-4">
        <AppText className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          UI Components
        </AppText>

        {/* Button variants */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-3">
          <AppText className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Buttons
          </AppText>
          <View className="flex-row gap-2 flex-wrap">
            <Button>
              <AppText>Primary</AppText>
            </Button>
            <Button variant="secondary">
              <AppText>Secondary</AppText>
            </Button>
            <Button variant="tertiary">
              <AppText>Tertiary</AppText>
            </Button>
            <Button variant="ghost">
              <AppText>Ghost</AppText>
            </Button>
          </View>
        </Card>

        {/* Icons */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-3">
          <AppText className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Icons (Lucide)
          </AppText>
          <View className="flex-row gap-4 items-center">
            <Heart size={24} color={iconColor} />
            <Star size={24} color={iconColor} />
            <Zap size={24} color={iconColor} />
          </View>
        </Card>

        {/* Dark mode */}
        <Card className="p-4 bg-white dark:bg-zinc-800 gap-2">
          <AppText className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Color Scheme
          </AppText>
          <AppText className="text-zinc-900 dark:text-zinc-100">
            Current: {isDark ? 'Dark' : 'Light'}
          </AppText>
        </Card>
      </View>
    </ScreenScrollView>
  );
}
