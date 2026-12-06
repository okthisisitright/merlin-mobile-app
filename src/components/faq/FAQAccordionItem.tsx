import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { FAQItem } from '../../types/faq';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { useHaptics } from '../../hooks/useHaptics';

interface FAQAccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  language: 'en' | 'ur';
}

export const FAQAccordionItem: React.FC<FAQAccordionItemProps> = ({
  item,
  isOpen,
  onToggle,
  language,
}) => {
  const { triggerLight } = useHaptics();

  const handlePress = () => {
    triggerLight();
    onToggle();
  };

  const isUrdu = language === 'ur';

  return (
    <View style={[styles.card, shadows.card]}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
      >
        <View style={styles.headerLeft}>
          <View style={styles.iconBox}>
            <MaterialIcons
              name="help-outline"
              size={18}
              color={colors.primary}
            />
          </View>

          <View style={styles.titleWrapper}>
            <Text
              style={[
                styles.categoryTag,
                isUrdu && styles.textRtl,
              ]}
            >
              {isUrdu ? item.tagUr || item.tagEn : item.tagEn}
            </Text>

            <Text
              style={[
                styles.questionText,
                isUrdu && styles.urduQuestion,
              ]}
            >
              {isUrdu ? item.questionUr : item.questionEn}
            </Text>
          </View>
        </View>

        <View style={styles.chevronBox}>
          <MaterialIcons
            name={isOpen ? 'expand-less' : 'expand-more'}
            size={22}
            color={colors.secondary}
          />
        </View>
      </Pressable>

      {isOpen ? (
        <View style={styles.content}>
          {isUrdu ? (
            /* Urdu primary presentation */
            <>
              <View style={styles.urduBox}>
                <View style={styles.urduHeaderRow}>
                  <MaterialIcons
                    name="verified-user"
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.urduSectionTitle}>
                    ہدایات برائے پولٹری فارمرز (اردو)
                  </Text>
                </View>
                <Text style={styles.urduBody}>{item.answerUr}</Text>
              </View>

              {item.metadata ? (
                <View style={styles.metadataGrid}>
                  {item.metadata.targetPh ? (
                    <View style={styles.metadataItem}>
                      <Text style={styles.metadataLabel}>ہدف پی ایچ (Target pH)</Text>
                      <Text style={styles.metadataValue}>
                        {item.metadata.targetPh}
                      </Text>
                    </View>
                  ) : null}

                  {item.metadata.duration ? (
                    <View style={styles.metadataItem}>
                      <Text style={styles.metadataLabel}>دورانیہ (Duration)</Text>
                      <Text style={styles.metadataValue}>
                        {item.metadata.duration}
                      </Text>
                    </View>
                  ) : null}
                </View>
              ) : null}

              {/* Secondary English reference for bilingual convenience */}
              <View style={styles.secondaryLangBox}>
                <Text style={styles.secondaryLangTitle}>English Summary</Text>
                <Text style={styles.secondaryLangBody}>{item.answerEn}</Text>
              </View>
            </>
          ) : (
            /* English primary presentation */
            <>
              <View style={styles.englishBox}>
                <Text style={styles.protocolTitle}>Clinical Protocol</Text>
                <Text style={styles.englishBody}>{item.answerEn}</Text>
              </View>

              {item.metadata ? (
                <View style={styles.metadataGrid}>
                  {item.metadata.targetPh ? (
                    <View style={styles.metadataItem}>
                      <MaterialIcons
                        name="science"
                        size={18}
                        color={colors.primary}
                      />
                      <View>
                        <Text style={styles.metadataLabel}>Target Water pH</Text>
                        <Text style={styles.metadataValue}>
                          {item.metadata.targetPh}
                        </Text>
                      </View>
                    </View>
                  ) : null}

                  {item.metadata.duration ? (
                    <View style={styles.metadataItem}>
                      <MaterialIcons
                        name="timer"
                        size={18}
                        color={colors.secondary}
                      />
                      <View>
                        <Text style={styles.metadataLabel}>Duration</Text>
                        <Text style={styles.metadataValue}>
                          {item.metadata.duration}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                </View>
              ) : null}

              {/* Authentic Urdu script container with RTL */}
              <View style={styles.urduBox}>
                <View style={styles.urduHeaderRow}>
                  <Text style={styles.urduSectionTitle}>
                    ہدایات برائے پولٹری فارمرز (اردو)
                  </Text>
                  <MaterialIcons
                    name="verified-user"
                    size={16}
                    color={colors.primary}
                  />
                </View>
                <Text style={styles.urduBody}>{item.answerUr}</Text>
              </View>
            </>
          )}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
    overflow: 'hidden',
  },
  header: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  pressed: {
    backgroundColor: colors.surfaceContainerLow,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 8,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  titleWrapper: {
    flex: 1,
  },
  categoryTag: {
    ...typography.labelSm,
    fontSize: 13,
    color: colors.primary,
    fontWeight: '700',
    marginBottom: 2,
  },
  questionText: {
    ...typography.headlineSm,
    fontSize: 14,
    color: colors.onSurface,
    fontWeight: '700',
    lineHeight: 20,
  },
  urduQuestion: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  chevronBox: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    marginTop: 2,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    gap: 10,
  },
  englishBox: {
    backgroundColor: colors.surfaceContainerLow,
    padding: 12,
    borderRadius: radius.md,
  },
  protocolTitle: {
    ...typography.labelSm,
    color: colors.secondary,
    fontWeight: '700',
    marginBottom: 4,
  },
  englishBody: {
    ...typography.bodyMd,
    fontSize: 13,
    color: colors.onSurface,
    lineHeight: 20,
  },
  metadataGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  metadataItem: {
    flex: 1,
    backgroundColor: colors.surfaceContainer,
    padding: 10,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metadataLabel: {
    ...typography.labelSm,
    fontSize: 13,
    color: colors.onSurfaceVariant,
  },
  metadataValue: {
    ...typography.labelLg,
    fontSize: 13,
    color: colors.onSurface,
    fontWeight: '700',
  },
  urduBox: {
    backgroundColor: colors.surfaceContainerHigh,
    padding: 12,
    borderRadius: radius.md,
  },
  urduHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  urduSectionTitle: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  urduBody: {
    fontSize: 14,
    lineHeight: 24,
    color: colors.onSurface,
    textAlign: 'right',
    writingDirection: 'rtl',
    fontWeight: '500',
  },
  secondaryLangBox: {
    backgroundColor: colors.surfaceContainerLow,
    padding: 10,
    borderRadius: radius.md,
  },
  secondaryLangTitle: {
    ...typography.labelSm,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    fontWeight: '700',
    marginBottom: 2,
  },
  secondaryLangBody: {
    ...typography.bodySm,
    fontSize: 14,
    color: colors.onSurfaceVariant,
    lineHeight: 21,
  },
});
