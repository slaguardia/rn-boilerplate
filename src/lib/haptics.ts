import * as Haptics from 'expo-haptics';

/**
 * Haptic feedback utilities.
 * Use these for tactile feedback on user interactions.
 */
export const haptics = {
  /** Light tap - for selections, toggles */
  light: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),

  /** Medium tap - for button presses */
  medium: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),

  /** Heavy tap - for significant actions */
  heavy: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),

  /** Success feedback */
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),

  /** Warning feedback */
  warning: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),

  /** Error feedback */
  error: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),

  /** Selection change - for pickers, sliders */
  selection: () => Haptics.selectionAsync(),
};
