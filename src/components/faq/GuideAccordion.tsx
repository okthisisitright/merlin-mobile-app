import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { MotionPressable } from '../common/MotionPressable';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { refinedColors as colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import type { FAQItem } from '../../types/faq';

export function GuideAccordion({
  item,
  open,
  isUrdu,
  onPress,
}: {
  item: FAQItem;
  open: boolean;
  isUrdu: boolean;
  onPress: () => void;
}) {
  const reduced = useReducedMotion();
  const [height, setHeight] = useState(0);
  const expansion = useSharedValue(open ? 1 : 0),
    bodyHeight = useSharedValue(0);
  useEffect(() => {
    expansion.set(withTiming(open ? 1 : 0, { duration: reduced ? 0 : 200 }));
    bodyHeight.set(
      withTiming(open ? height : 0, { duration: reduced ? 0 : 220 }),
    );
  }, [bodyHeight, expansion, height, open, reduced]);
  const shell = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      expansion.get(),
      [0, 1],
      [colors.border, colors.primary],
    ),
  }));
  const body = useAnimatedStyle(() => ({
    height: bodyHeight.get(),
    opacity: expansion.get(),
  }));
  const arrow = useAnimatedStyle(() => ({
    transform: [{ rotate: `${expansion.get() * 180}deg` }],
  }));
  return (
    <Animated.View style={[styles.item, shell]}>
      <MotionPressable
        onPress={onPress}
        style={styles.questionRow}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <MaterialCommunityIcons
          name={item.iconName as keyof typeof MaterialCommunityIcons.glyphMap}
          size={23}
          color={colors.primary}
        />
        <Text style={[styles.question, isUrdu && styles.urdu]}>
          {isUrdu ? item.questionUr : item.questionEn}
        </Text>
        <Animated.View style={arrow}>
          <MaterialCommunityIcons
            name="chevron-down"
            size={21}
            color={colors.onSurfaceVariant}
          />
        </Animated.View>
      </MotionPressable>
      <Animated.View
        style={[styles.clip, body]}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
        aria-hidden={!open}
      >
        <View
          style={styles.measure}
          onLayout={(event) => setHeight(Math.ceil(event.nativeEvent.layout.height))}
        >
          <Text style={[styles.answer, isUrdu && styles.urdu]}>
            {isUrdu ? item.answerUr : item.answerEn}
          </Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  item: {
    borderRadius: 22,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  questionRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  question: { ...typography.labelLg, flex: 1, minWidth: 0, color: colors.onSurface },
  clip: { overflow: 'hidden' },
  measure: { position: 'absolute', left: 0, right: 0, top: 0 },
  answer: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  urdu: {
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 32,
    fontSize: 17,
    paddingVertical: 2,
  },
});
