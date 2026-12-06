import { useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
let reduced = Platform.OS === 'web' && typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
const listeners = new Set<() => void>();
let remove: (() => void) | undefined;
function update(value: boolean) { if (reduced !== value) { reduced = value; listeners.forEach(fn => fn()); } }
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    AccessibilityInfo.isReduceMotionEnabled().then(update).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', update);
    const media = Platform.OS === 'web' && typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : undefined;
    const changed = () => update(media?.matches ?? false);
    media?.addEventListener('change', changed);
    remove = () => { subscription.remove(); media?.removeEventListener('change', changed); };
  }
  return () => { listeners.delete(listener); if (!listeners.size) { remove?.(); remove = undefined; } };
}
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => reduced, () => false);
