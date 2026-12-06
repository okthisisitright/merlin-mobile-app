import { useCallback, useState, useSyncExternalStore } from 'react';
import { Keyboard, LayoutChangeEvent, Platform } from 'react-native';

interface KeyboardSnapshot {
  visible: boolean;
  height: number;
}

const CLOSED_SNAPSHOT: KeyboardSnapshot = { visible: false, height: 0 };
let currentSnapshot: KeyboardSnapshot = CLOSED_SNAPSHOT;
const listeners = new Set<() => void>();
let remove: (() => void) | undefined;

function emitChange() {
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const show = Keyboard.addListener(showEvent, (event) => {
      const nextHeight = Math.max(
        0,
        Math.round(event?.endCoordinates?.height ?? 0),
      );
      if (!currentSnapshot.visible || currentSnapshot.height !== nextHeight) {
        currentSnapshot = { visible: true, height: nextHeight };
        emitChange();
      }
    });

    const hide = Keyboard.addListener(hideEvent, () => {
      if (currentSnapshot.visible || currentSnapshot.height !== 0) {
        currentSnapshot = CLOSED_SNAPSHOT;
        emitChange();
      }
    });

    remove = () => {
      show.remove();
      hide.remove();
    };
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      remove?.();
      remove = undefined;
    }
  };
}

export const useKeyboardVisible = () =>
  useSyncExternalStore(
    subscribe,
    () => currentSnapshot.visible,
    () => false,
  );

export const useKeyboardHeight = () =>
  useSyncExternalStore(
    subscribe,
    () => currentSnapshot.height,
    () => 0,
  );

/**
 * Tracks outer container layout height and computes the exact uncompensated
 * keyboard overlap. Works seamlessly whether Android `adjustResize` shrinks
 * the root window or edge-to-edge leaves the window full height.
 */
export function useKeyboardLayout() {
  const visible = useKeyboardVisible();
  const keyboardHeight = useKeyboardHeight();
  const [heights, setHeights] = useState({ baseline: 0, current: 0 });

  const onContainerLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const nextHeight = Math.round(event.nativeEvent.layout.height);
      if (nextHeight <= 0) return;
      setHeights((prev) => {
        const nextBaseline =
          !currentSnapshot.visible || nextHeight > prev.baseline
            ? nextHeight
            : prev.baseline;
        if (prev.baseline === nextBaseline && prev.current === nextHeight) {
          return prev;
        }
        return { baseline: nextBaseline, current: nextHeight };
      });
    },
    [],
  );

  const baseline = Math.max(heights.baseline, heights.current);
  const alreadyShrunk =
    visible && baseline > 0 && heights.current > 0
      ? Math.max(0, baseline - heights.current)
      : 0;
  const keyboardOverlap = visible
    ? Math.max(0, keyboardHeight - alreadyShrunk)
    : 0;

  return {
    keyboardVisible: visible,
    keyboardHeight,
    keyboardOverlap,
    onContainerLayout,
  };
}
