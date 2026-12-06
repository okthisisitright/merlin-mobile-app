import { MotionPressable as Pressable } from '../src/components/common/MotionPressable';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GuideAccordion } from '../src/components/faq/GuideAccordion';
import { useReducedMotion } from '../src/hooks/useReducedMotion';
import { AppHeader } from '../src/components/common/AppHeader';
import { faqs } from '../src/data/faqs';
import { refinedColors as colors } from '../src/theme/colors';
import { typography } from '../src/theme/typography';
import { useHaptics } from '../src/hooks/useHaptics';

type Language = 'en' | 'ur';

export default function FAQScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { triggerLight, triggerSelection } = useHaptics();
  const [language, setLanguage] = useState<Language>('en');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [switchWidth, setSwitchWidth] = useState(0);
  const langSlide = useMemo(() => new Animated.Value(0), []);
  const isUrdu = language === 'ur';

  useEffect(() => {
    const halfWidth = switchWidth > 0 ? (switchWidth - 8) / 2 : 0;
    if (halfWidth > 0) {
      if (reduced) {
        langSlide.setValue(language === 'en' ? 0 : halfWidth);
        return;
      }
      const animation = Animated.spring(langSlide, {
        toValue: language === 'en' ? 0 : halfWidth,
        damping: 18,
        stiffness: 220,
        mass: 0.75,
        useNativeDriver: Platform.OS !== 'web',
      });
      animation.start();
      return () => animation.stop();
    }
  }, [langSlide, language, reduced, switchWidth]);

  const toggleItem = (id: string) => {
    triggerLight();
    setOpenId((prev) => (prev === id ? null : id));
  };

  const selectLanguage = (nextLang: Language) => {
    if (nextLang === language) return;
    triggerSelection();
    setLanguage(nextLang);
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        tone="refined"
        showBack
        title={isUrdu ? 'رہنمائی' : 'Poultry guides'}
        rightAction={<View />}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom + 28, 48) },
        ]}
      >
        <View
          style={styles.languageSwitch}
          onLayout={(e) => setSwitchWidth(e.nativeEvent.layout.width)}
        >
          {switchWidth > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.languagePill,
                {
                  width: (switchWidth - 8) / 2,
                  transform: [{ translateX: langSlide }],
                },
              ]}
            />
          ) : null}
          <Pressable
            onPress={() => selectLanguage('en')}
            style={styles.languageButton}
            accessibilityRole="radio"
            accessibilityState={{ selected: language === 'en' }}
          >
            <Text
              style={[
                styles.languageText,
                language === 'en' && styles.languageTextSelected,
              ]}
            >
              English
            </Text>
          </Pressable>
          <Pressable
            onPress={() => selectLanguage('ur')}
            style={styles.languageButton}
            accessibilityRole="radio"
            accessibilityState={{ selected: language === 'ur' }}
          >
            <Text
              style={[
                styles.languageText,
                styles.urduToggleText,
                language === 'ur' && styles.languageTextSelected,
              ]}
            >
              اردو
            </Text>
          </Pressable>
        </View>

        <View style={styles.list}>
          {faqs.map((item) => (
            <GuideAccordion
              key={item.id}
              item={item}
              open={item.id === openId}
              isUrdu={isUrdu}
              onPress={() => toggleItem(item.id)}
            />
          ))}
        </View>

        <Pressable
          onPress={() => {
            triggerLight();
            router.push('/contact');
          }}
          style={({ pressed }) => [
            styles.supportButton,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
        >
          <MaterialCommunityIcons
            name="whatsapp"
            size={21}
            color={colors.onPrimary}
          />
          <Text style={[styles.supportText, isUrdu && styles.urduSupportText]}>
            {isUrdu ? 'ویٹرنری ڈیسک سے رابطہ کریں' : 'Ask the veterinary desk'}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 48,
  },
  languageSwitch: {
    height: 52,
    borderRadius: 26,
    padding: 4,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    position: 'relative',
  },
  languagePill: {
    position: 'absolute',
    left: 4,
    top: 4,
    bottom: 4,
    borderRadius: 22,
    backgroundColor: colors.primary,
  },
  languageButton: {
    flex: 1,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  languageText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
  urduToggleText: {
    lineHeight: 26,
    paddingVertical: 2,
  },
  languageTextSelected: {
    color: colors.onPrimary,
  },
  list: {
    marginTop: 20,
    gap: 12,
  },
  supportButton: {
    minHeight: 56,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 28,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 28,
  },
  supportText: {
    ...typography.labelLg,
    color: colors.onPrimary,
    flexShrink: 1,
  },
  urduSupportText: {
    lineHeight: 28,
    paddingVertical: 2,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.98 }],
  },
});
