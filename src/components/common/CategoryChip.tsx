import React from 'react';
import { Pressable, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { useHaptics } from '../../hooks/useHaptics';

interface CategoryChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  count?: number;
  style?: ViewStyle;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  selected,
  onPress,
  count,
  style,
}) => {
  const { triggerSelection } = useHaptics();

  const handlePress = () => {
    triggerSelection();
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selectedChip : styles.unselectedChip,
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text
        style={[
          styles.label,
          selected ? styles.selectedLabel : styles.unselectedLabel,
        ]}
      >
        {label}
      </Text>

      {count !== undefined ? (
        <View
          style={[
            styles.badge,
            selected ? styles.selectedBadge : styles.unselectedBadge,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              selected ? styles.selectedBadgeText : styles.unselectedBadgeText,
            ]}
          >
            {count}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  selectedChip: {
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  unselectedChip: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  label: {
    ...typography.labelMd,
  },
  selectedLabel: {
    color: colors.onPrimary,
    fontWeight: '700',
  },
  unselectedLabel: {
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  badge: {
    marginLeft: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.xs,
  },
  selectedBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  unselectedBadge: {
    backgroundColor: colors.surfaceContainer,
  },
  badgeText: {
    ...typography.labelSm,
  },
  selectedBadgeText: {
    color: colors.onPrimary,
  },
  unselectedBadgeText: {
    color: colors.onSurfaceVariant,
  },
});
