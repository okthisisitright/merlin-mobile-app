import * as Haptics from 'expo-haptics';

function createHaptics() {
  const triggerLight = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Gracefully ignore on unsupported devices
    }
  };

  const triggerMedium = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      // Gracefully ignore on unsupported devices
    }
  };

  const triggerSliderHaptic = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      // Gracefully ignore on unsupported devices
    }
  };

  const triggerSuccess = async () => {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      // Gracefully ignore on unsupported devices
    }
  };

  const triggerSelection = async () => {
    try {
      await Haptics.selectionAsync();
    } catch {
      // Gracefully ignore on unsupported devices
    }
  };

  return {
    triggerLight,
    triggerMedium,
    triggerSliderHaptic,
    triggerSuccess,
    triggerSelection,
  };
}

const haptics = createHaptics();
export function useHaptics() { return haptics; }
