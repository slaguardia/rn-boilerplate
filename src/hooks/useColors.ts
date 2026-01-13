import { useColorScheme } from 'react-native';

/**
 * Returns dynamic colors based on the current color scheme.
 * Use these for icon colors since className doesn't work with lucide icons.
 */
export function useColors() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return {
    isDark,
    // Primary icon color
    icon: isDark ? '#e4e4e7' : '#111',
    // Muted/secondary icon color
    iconMuted: isDark ? '#a1a1aa' : '#666',
    // Icons on dark backgrounds (FABs, primary buttons)
    iconOnDark: isDark ? '#18181b' : '#fff',
    // Background colors
    background: isDark ? '#18181b' : '#fafafa',
    card: isDark ? '#27272a' : '#fff',
    // Text colors
    text: isDark ? '#fafafa' : '#18181b',
    textMuted: isDark ? '#a1a1aa' : '#71717a',
  };
}
