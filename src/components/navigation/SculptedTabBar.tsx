import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import type { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { MotionPressable as Pressable } from '../common/MotionPressable';
import Animated, {
  cancelAnimation,
  interpolate,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHaptics } from '../../hooks/useHaptics';
import { useKeyboardVisible } from '../../hooks/useKeyboardVisible';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { fontFamilies } from '../../theme/typography';
import {
  DOCK_HEIGHT,
  DOCK_SPRING,
  dockOutline,
  prepareDockGeometry,
  dragPosition,
  resolveCommit,
  settleIndex,
  tabCenter,
} from './dockMotion';
const AnimatedPath = Animated.createAnimatedComponent(Path);
type BottomTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];
type Icon = keyof typeof MaterialCommunityIcons.glyphMap;
const metadata: Record<string, { label: string; icon: Icon }> = {
  home: { label: 'Home', icon: 'view-dashboard-outline' },
  products: { label: 'Products', icon: 'flask-outline' },
  calculator: { label: 'Calculator', icon: 'calculator-variant-outline' },
  'about-us': { label: 'About', icon: 'account-group-outline' },
};
const TabLabel = React.memo(function TabLabel({
  name,
  center,
  width,
  count,
  index,
}: {
  name: string;
  center: SharedValue<number>;
  width: number;
  count: number;
  index: number;
}) {
  const meta = metadata[name];
  const compact = width > 0 && (width - 16) / count < 82;
  const activeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      Math.abs(center.get() - tabCenter(index, width, count)),
      [0, ((width - 16) / count) * 0.65],
      [1, 0],
      'clamp',
    ),
  }));
  return (
    <View
      style={styles.labelSlot}
      pointerEvents="none"
      aria-hidden
      accessible={false}
    >
      <MaterialCommunityIcons name={meta.icon} size={22} color="#B8C6BC" />
      <Text
        style={[styles.label, compact && styles.labelCompact]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.78}
        maxFontSizeMultiplier={1.15}
      >
        {meta.label}
      </Text>
      <Animated.View style={[styles.activeLabel, activeStyle]}>
        <MaterialCommunityIcons name={meta.icon} size={22} color="#162818" />
        <Text
          style={[styles.label, compact && styles.labelCompact, styles.selectedText]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.78}
          maxFontSizeMultiplier={1.15}
        >
          {meta.label}
        </Text>
      </Animated.View>
    </View>
  );
});
export function SculptedTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets(),
    reduced = useReducedMotion();
  const { triggerSelection } = useHaptics();
  const [width, setWidth] = useState(0);
  const keyboardVisible = useKeyboardVisible();
  const geometry = useMemo(() => prepareDockGeometry(width), [width]);
  const center = useSharedValue(0),
    start = useSharedValue(0),
    dragging = useSharedValue(false),
    gestureValid = useSharedValue(false),
    suppressTap = useSharedValue(false),
    committed = useSharedValue(state.index),
    measuredWidth = useSharedValue(0);
  const count = state.routes.length;
  const settle = useCallback(
    (index: number, velocity = 0) => {
      const target = tabCenter(index, width, count);
      center.set(
        reduced ? target : withSpring(target, { ...DOCK_SPRING, velocity }),
      );
    },
    [center, count, reduced, width],
  );
  useEffect(() => {
    const resized = measuredWidth.get() !== width;
    if (resized || committed.get() !== state.index) {
      gestureValid.set(false);
      dragging.set(false);
      const target = tabCenter(state.index, width, count);
      center.set(resized || reduced ? target : withSpring(target, DOCK_SPRING));
    }
    measuredWidth.set(width);
    committed.set(state.index);
  }, [
    center,
    committed,
    count,
    dragging,
    gestureValid,
    measuredWidth,
    reduced,
    state.index,
    width,
  ]);
  useEffect(() => () => cancelAnimation(center), [center]);
  const commit = useCallback(
    (index: number, velocity = 0, alreadySettling = false) => {
      const route = state.routes[index];
      if (!route) return;
      const event = emitter.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      const next = resolveCommit(
        state.index,
        index,
        event.defaultPrevented,
        false,
      );
      if (!alreadySettling || next !== index) settle(next, velocity);
      if (next !== state.index) {
        committed.set(next);
        triggerSelection();
        navigateToTab(route.key);
      }
    },
    [
      committed,
      emitter,
      navigateToTab,
      settle,
      state.index,
      state.routes,
      triggerSelection,
    ],
  );
  const gesture = useMemo(() => Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-12, 12])
    .onBegin(() => {
      gestureValid.set(true);
      cancelAnimation(center);
      start.set(center.get());
      suppressTap.set(false);
    })
    .onStart(() => {
      if (!gestureValid.get()) return;
      dragging.set(true);
      suppressTap.set(true);
    })
    .onUpdate((event) => {
      if (!gestureValid.get() || !dragging.get()) return;
      center.set(dragPosition(start.get(), event.translationX, width, count));
    })
    .onEnd((event) => {
      if (!gestureValid.get() || !dragging.get()) return;
      dragging.set(false);
      const next = settleIndex(center.get(), event.velocityX, width, count, event.translationX);
      const target = tabCenter(next, width, count);
      center.set(reduced ? target : withSpring(target, { ...DOCK_SPRING, velocity: event.velocityX }));
      runOnJS(commit)(next, event.velocityX, true);
    })
    .onFinalize((_event, success) => {
      if (!success) {
        dragging.set(false);
        const target = tabCenter(committed.get(), width, count);
        center.set(reduced ? target : withSpring(target, DOCK_SPRING));
      }
    }), [center,commit,committed,count,dragging,gestureValid,reduced,start,suppressTap,width]);
  const outline = useAnimatedProps(() => ({
    d: dockOutline(width, center.get(), geometry),
  }));
  const capsule = useAnimatedStyle(() => ({
    transform: [{ translateX: center.get() - ((width - 16) / count - 10) / 2 }],
  }));
  if (keyboardVisible) return null;
  return (
    <View
      pointerEvents="box-none"
      style={[styles.outer, { paddingBottom: Math.max(insets.bottom, 14) }]}
    >
      <GestureDetector gesture={gesture} touchAction="pan-y">
        <View
          testID="sculpted-dock"
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
          style={styles.dock}
        >
          {width > 0 && (
            <>
              <Svg
                width={width}
                height={DOCK_HEIGHT}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
                aria-hidden
              >
                <AnimatedPath animatedProps={outline} fill="#162818" />
              </Svg>
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.capsule,
                  { width: (width - 16) / count - 10 },
                  capsule,
                ]}
              />
            </>
          )}
          <View style={styles.items}>
            {state.routes.map((route, index) => (
              <Pressable
                key={route.key}
                onPress={() => {
                  if (!suppressTap.get()) commit(index);
                }}
                onLongPress={() =>
                  emitter.emit({ type: 'tabLongPress', target: route.key })
                }
                accessibilityRole="tab"
                accessibilityLabel={
                  descriptors[route.key].options.tabBarAccessibilityLabel ??
                  metadata[route.name].label
                }
                accessibilityState={{ selected: state.index === index }}
                style={styles.item}
              >
                <TabLabel
                  name={route.name}
                  center={center}
                  width={width}
                  count={count}
                  index={index}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </GestureDetector>
    </View>
  );
}
const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    alignItems: 'center',
  },
  dock: {
    width: '100%',
    maxWidth: 460,
    height: DOCK_HEIGHT,
    ...Platform.select({
      web: { filter: 'drop-shadow(0 8px 12px rgba(17,32,23,0.14))' },
      default: {
        shadowColor: '#162818',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 12,
      },
    }),
  },
  capsule: {
    position: 'absolute',
    left: 0,
    top: 8,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
  },
  items: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    height: 62,
    flexDirection: 'row',
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  labelSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    width: '100%',
    paddingHorizontal: 3,
  },
  activeLabel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingHorizontal: 3,
  },
  label: {
    fontFamily: fontFamilies.medium,
    fontSize: 13,
    lineHeight: 17,
    color: '#B8C6BC',
    textAlign: 'center',
  },
  labelCompact: { fontSize: 12, letterSpacing: -0.25 },
  selectedText: { color: '#162818', fontFamily: fontFamilies.bold },
});
