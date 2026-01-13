import { ScrollView, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenScrollViewProps extends ScrollViewProps {
  children: React.ReactNode;
}

export function ScreenScrollView({ children, style, ...props }: ScreenScrollViewProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-zinc-50 dark:bg-zinc-900"
      contentContainerStyle={[
        { paddingBottom: insets.bottom + 16 },
        typeof style === 'object' ? style : undefined,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      {...props}
    >
      {children}
    </ScrollView>
  );
}
