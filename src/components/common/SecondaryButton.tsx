import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { useHaptics } from '../../hooks/useHaptics';

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: keyof typeof MaterialIcons.glyphMap;
  iconPosition?: 'left' | 'right';
  variant?: 'outline' | 'soft' | 'slate';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  onPress,
  icon,
  iconPosition = 'left',
  variant = 'outline',
  loading = false,
  disabled = false,
  style,
  textStyle,
  size = 'md',
}) => {
  const { triggerLight } = useHaptics();

  const handlePress = () => {
    if (disabled || loading) return;
    triggerLight();
    onPress();
  };

  const getBackgroundColor = () => {
    if (variant === 'slate') return colors.secondary;
    if (variant === 'soft') return colors.surfaceContainerLow;
    return colors.surfaceContainerLowest;
  };

  const getBorderColor = () => {
    if (variant === 'slate') return colors.secondary;
    if (variant === 'soft') return colors.borderSubtle;
    return colors.border;
  };

  const getTextColor = () => {
    if (variant === 'slate') return colors.onSecondary;
    if (variant === 'soft') return colors.primary;
    return colors.onSurface;
  };

  const getHeight = () => {
    if (size === 'sm') return 36;
    if (size === 'lg') return 52;
    return 46;
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          height: getHeight(),
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' ? (
            <MaterialIcons
              name={icon}
              size={size === 'sm' ? 16 : 18}
              color={getTextColor()}
              style={styles.iconLeft}
            />
          ) : null}

          <Text
            style={[
              styles.text,
              { color: getTextColor() },
              size === 'sm' && styles.textSm,
              size === 'lg' && styles.textLg,
              textStyle,
            ]}
          >
            {title}
          </Text>

          {icon && iconPosition === 'right' ? (
            <MaterialIcons
              name={icon}
              size={size === 'sm' ? 16 : 18}
              color={getTextColor()}
              style={styles.iconRight}
            />
          ) : null}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...typography.labelLg,
    fontWeight: '700',
  },
  textSm: {
    ...typography.labelMd,
    fontSize: 13,
  },
  textLg: {
    fontSize: 15,
  },
  iconLeft: {
    marginRight: 6,
  },
  iconRight: {
    marginLeft: 6,
  },
});
