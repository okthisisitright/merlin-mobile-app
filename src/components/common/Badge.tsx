import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';

interface BadgeProps {
  label: string;
  variant?: 'olive' | 'slate' | 'neutral' | 'error' | 'success';
  size?: 'sm' | 'md';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'olive',
  size = 'md',
  style,
  textStyle,
}) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'slate':
        return colors.secondaryContainer;
      case 'error':
        return colors.errorContainer;
      case 'success':
        return colors.successContainer;
      case 'neutral':
        return colors.surfaceContainer;
      case 'olive':
      default:
        return 'rgba(122, 154, 46, 0.15)';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'slate':
        return colors.secondary;
      case 'error':
        return colors.error;
      case 'success':
        return colors.success;
      case 'neutral':
        return colors.onSurfaceVariant;
      case 'olive':
      default:
        return colors.primary;
    }
  };

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: getBackgroundColor() },
        size === 'sm' && styles.badgeSm,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: getTextColor() },
          size === 'sm' && styles.textSm,
          textStyle,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.xs,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  text: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  textSm: {
    fontSize: 13,
    lineHeight: 18,
  },
});
