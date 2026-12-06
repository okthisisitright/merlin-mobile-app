import React, { useCallback, useMemo, useRef } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ScreenTransitionProps {
  variant?: 'original' | 'fade';
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function ScreenTransition({
  children,
  style,
  variant = 'original',
}: ScreenTransitionProps) {
  const reduced = useReducedMotion();
  const opacity = useMemo(() => new Animated.Value(1), []);
  const translateY = useMemo(() => new Animated.Value(0), []);
  const scale = useMemo(() => new Animated.Value(1), []);
  const hasMounted = useRef(false);

  useFocusEffect(
    useCallback(() => {
      const useNative = Platform.OS !== 'web';
      if (!hasMounted.current) {
        hasMounted.current = true;
        return;
      }

      if (variant === 'fade' || reduced) {
        opacity.setValue(reduced ? 1 : 0.88);
        const fade = Animated.timing(opacity, {
          toValue: 1,
          duration: reduced ? 0 : 160,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: useNative,
        });
        fade.start();
        return () => fade.stop();
      }

      opacity.setValue(0.18);
      translateY.setValue(12);
      scale.setValue(0.985);

      const anim = Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: useNative,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          damping: 20,
          stiffness: 220,
          mass: 0.8,
          useNativeDriver: useNative,
        }),
        Animated.spring(scale, {
          toValue: 1,
          damping: 20,
          stiffness: 220,
          mass: 0.8,
          useNativeDriver: useNative,
        }),
      ]);

      anim.start();
      return () => anim.stop();
    }, [opacity, reduced, scale, translateY, variant]),
  );

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
