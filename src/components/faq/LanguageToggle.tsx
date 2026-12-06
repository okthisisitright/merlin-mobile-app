import React from 'react';
import { Platform, View, Text, StyleSheet, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { useHaptics } from '../../hooks/useHaptics';

interface LanguageToggleProps {
  language: 'en' | 'ur';
  onLanguageChange: (lang: 'en' | 'ur') => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  language,
  onLanguageChange,
}) => {
  const { triggerSelection } = useHaptics();

  const handleSelect = (lang: 'en' | 'ur') => {
    if (language === lang) return;
    triggerSelection();
    onLanguageChange(lang);
  };

  return (
    <View style={styles.container}>
      <View style={styles.pillTrack}>
        <Pressable
          onPress={() => handleSelect('en')}
          style={[styles.segment, language === 'en' && styles.activeSegment]}
          accessibilityRole="button"
          accessibilityState={{ selected: language === 'en' }}
        >
          <MaterialIcons
            name="translate"
            size={16}
            color={language === 'en' ? colors.primary : colors.onSurfaceVariant}
          />
          <Text
            style={[styles.segmentText, language === 'en' && styles.activeText]}
          >
            English {language === 'en' ? '(Active)' : ''}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleSelect('ur')}
          style={[styles.segment, language === 'ur' && styles.activeSegment]}
          accessibilityRole="button"
          accessibilityState={{ selected: language === 'ur' }}
        >
          <Text
            style={[styles.urduText, language === 'ur' && styles.activeText]}
          >
            اردو (Urdu) {language === 'ur' ? '(فعال)' : ''}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  pillTrack: {
    backgroundColor: colors.surfaceContainerHighest,
    padding: 3,
    borderRadius: radius.md,
    flexDirection: 'row',
  },
  segment: {
    flex: 1,
    height: 40,
    borderRadius: radius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  activeSegment: {
    backgroundColor: colors.surfaceContainerLowest,
    elevation: 2,
    ...Platform.select({
      web: { boxShadow: '0 1px 3px rgba(16, 42, 67, 0.08)' },
      default: {
        shadowColor: '#102A43',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
    }),
  },
  segmentText: {
    ...typography.labelLg,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  activeText: {
    color: colors.onSurface,
    fontWeight: '700',
  },
  urduText: {
    ...typography.labelLg,
    fontSize: 14,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
});
