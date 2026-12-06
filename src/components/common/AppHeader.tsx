import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, refinedColors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useHaptics } from '../../hooks/useHaptics';

interface AppHeaderProps {
  tone?: 'original' | 'refined';
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
}

export function AppHeader({
  tone = 'original',
  title,
  subtitle,
  showBack = false,
  onBackPress,
  rightAction,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { triggerLight } = useHaptics();

  const handleBack = () => {
    triggerLight();
    if (onBackPress) onBackPress();
    else if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/home');
  };

  return (
    <View
      style={[
        styles.shell,
        { paddingTop: Math.max(insets.top, 12) },
        tone === 'refined' && { backgroundColor: refinedColors.background },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.leading}>
          {showBack ? (
            <Pressable
              onPress={handleBack}
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={22}
                color={colors.onSurface}
              />
            </Pressable>
          ) : null}
          {title ? (
            <View style={styles.titleBlock}>
              <Text
                style={styles.title}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.82}
              >
                {title}
              </Text>
              {subtitle ? (
                <Text style={styles.subtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              ) : null}
            </View>
          ) : (
            <View style={styles.brandRow}>
              <Image
                source={require('../../../assets/imgs/merlin_logo.webp')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="Merlin Life Care"
              />
            </View>
          )}
        </View>
        {rightAction ?? (
          <Pressable
            onPress={() => {
              triggerLight();
              router.push('/contact');
            }}
            style={({ pressed }) => [
              styles.supportPill,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Contact us"
          >
            <MaterialCommunityIcons
              name="whatsapp"
              size={19}
              color={colors.onPrimary}
            />
            <Text style={styles.supportPillText}>
              {tone === 'refined' ? 'Contact' : 'CONTACT US'}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    backgroundColor: colors.background,
    paddingBottom: 6,
  },
  row: {
    minHeight: 68,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leading: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingRight: 10,
  },
  brandRow: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    maxWidth: 184,
    height: 50,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...typography.headlineMd,
    lineHeight: 28,
    color: colors.onSurface,
  },
  subtitle: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
  },
  supportPill: {
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 22,
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: colors.primary,
  },
  supportPillText: {
    ...typography.labelMd,
    color: colors.onPrimary,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
});
