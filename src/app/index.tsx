import { View, useColorScheme } from 'react-native';
import { Link, Stack } from 'expo-router';
import { Button, Card, Text } from 'heroui-native';
import { ChevronRight } from 'lucide-react-native';
import { ScreenScrollView } from '@/components/ScreenScrollView';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const iconColor = isDark ? '#a1a1aa' : '#666';

  return (
    <ScreenScrollView>
      <Stack.Screen options={{ title: 'Home' }} />

      <View className="p-4 gap-4">
        <Text className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Welcome
        </Text>

        <Text className="text-zinc-600 dark:text-zinc-400">
          This is a lightweight React Native boilerplate with Expo Router,
          HeroUI, and React Query.
        </Text>

        <Card className="bg-white dark:bg-zinc-800">
          <Link href="/example" asChild>
            <Button variant="ghost" className="w-full justify-between">
              <Text className="text-zinc-900 dark:text-zinc-100">
                Example Screen
              </Text>
              <ChevronRight size={20} color={iconColor} />
            </Button>
          </Link>
        </Card>
      </View>
    </ScreenScrollView>
  );
}
