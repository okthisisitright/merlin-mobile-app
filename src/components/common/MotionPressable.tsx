import React, { useEffect } from 'react';
import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useReducedMotion } from '../../hooks/useReducedMotion';
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// A single feedback layer: press immediately, release without a transform jump.
export function MotionPressable({
  style,
  onPressIn,
  onPressOut,
  disabled,
  ...props
}: PressableProps) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const resolvedStyle =
    typeof style === 'function' ? style({ pressed: false }) : style;
  const fill = StyleSheet.flatten(resolvedStyle)?.backgroundColor;
  const targetFill = typeof fill === 'string' ? fill : 'transparent';
  const background = useSharedValue(targetFill);
  useEffect(() => {
    background.set(withTiming(targetFill, { duration: reduced ? 0 : 160 }));
  }, [background, reduced, targetFill]);
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
    backgroundColor: background.get(),
  }));
  return (
    <AnimatedPressable
      {...props}
      accessibilityRole={props.accessibilityRole ?? 'button'}
      aria-selected={props.accessibilityState?.selected}
      aria-checked={
        props.accessibilityState?.checked ??
        (props.accessibilityRole === 'radio'
          ? props.accessibilityState?.selected
          : undefined)
      }
      aria-expanded={props.accessibilityState?.expanded}
      disabled={disabled}
      style={[resolvedStyle, animated]}
      onPressIn={(event) => {
        scale.set(reduced ? 1 : withTiming(0.98, { duration: 65 }));
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.set(
          reduced
            ? 1
            : withSpring(1, { stiffness: 400, damping: 32, mass: 0.7 }),
        );
        onPressOut?.(event);
      }}
    />
  );
}
