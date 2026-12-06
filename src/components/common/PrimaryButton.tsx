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

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: keyof typeof MaterialIcons.glyphMap;
  iconPosition?: 'left' | 'right';
  variant?: 'olive' | 'dark' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  icon,
  iconPosition = 'right',
  variant = 'olive',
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
    if (disabled) return colors.surfaceDim;
    if (variant === 'secondary') return colors.secondary;
    if (variant === 'dark') return colors.primaryDark;
    return colors.brandOlive;
  };

  const getHeight = () => {
    if (size === 'sm') return 42;
    if (size === 'lg') return 58;
    return 50;
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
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
        <ActivityIndicator size="small" color={colors.onPrimary} />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' ? (
            <MaterialIcons
              name={icon}
              size={size === 'sm' ? 16 : 18}
              color={colors.onPrimary}
              style={styles.iconLeft}
            />
          ) : null}

          <Text
            style={[
              styles.text,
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
              color={colors.onPrimary}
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
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.6,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...typography.labelLg,
    color: colors.onPrimary,
    fontWeight: '700',
  },
  textSm: {
    ...typography.labelMd,
    fontSize: 13,
  },
  textLg: {
    fontSize: 16,
  },
  iconLeft: {
    marginRight: 6,
  },
  iconRight: {
    marginLeft: 6,
  },
});
