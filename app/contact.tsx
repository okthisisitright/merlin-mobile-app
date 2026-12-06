import { MotionPressable as Pressable } from '../src/components/common/MotionPressable';
import React, { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../src/components/common/AppHeader';
import { companyInfo } from '../src/data/company';
import { ContactService } from '../src/services/contactService';
import { linkingService } from '../src/services/linkingService';
import { refinedColors as colors } from '../src/theme/colors';
import { typography } from '../src/theme/typography';
import { useHaptics } from '../src/hooks/useHaptics';
import { useKeyboardLayout } from '../src/hooks/useKeyboardVisible';

const ISSUES = ['Product guidance', 'Dose check', 'Flock concern'];

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const { keyboardVisible, keyboardOverlap, onContainerLayout } =
    useKeyboardLayout();
  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const composerYRef = useRef(0);
  const { triggerLight, triggerSelection } = useHaptics();
  const [issue, setIssue] = useState(ISSUES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(false);
  const [composerHeight, setComposerHeight] = useState(124);

  const scrollToComposer = () => {
    setTimeout(() => {
      if (composerYRef.current > 0) {
        scrollRef.current?.scrollTo({
          y: Math.max(0, composerYRef.current - 16),
          animated: true,
        });
      }
    }, 90);
  };

  useEffect(() => {
    if (keyboardVisible && focused) {
      scrollToComposer();
    }
  }, [keyboardVisible, focused]);

  const openWhatsApp = () => {
    const draft = { issue, message };
    const nextError = ContactService.validate(draft);
    setError(nextError ?? '');
    if (nextError) return;
    Keyboard.dismiss();
    triggerLight();
    linkingService.openWhatsApp(
      companyInfo.technicalDeskWhatsApp,
      ContactService.buildWhatsAppMessage(draft),
    );
  };

  return (
    <View style={styles.screen} onLayout={onContainerLayout}>
      <View style={[styles.screen, { paddingBottom: keyboardOverlap }]}>
        <AppHeader
          tone="refined"
          showBack
          title="Veterinary support"
          rightAction={<View />}
        />
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom + 32, 48) },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.quickContact}>
            <Pressable
              style={styles.quickAction}
              onPress={() =>
                linkingService.openWhatsApp(companyInfo.technicalDeskWhatsApp)
              }
            >
              <MaterialCommunityIcons
                name="whatsapp"
                size={24}
                color={colors.primary}
              />
              <Text
                style={styles.quickText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                WhatsApp
              </Text>
            </Pressable>
            <Pressable
              style={styles.quickAction}
              onPress={() =>
                linkingService.openPhone(companyInfo.officialLandline)
              }
            >
              <MaterialCommunityIcons
                name="phone-outline"
                size={24}
                color={colors.primary}
              />
              <Text
                style={styles.quickText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                Call
              </Text>
            </Pressable>
            <Pressable
              style={styles.quickAction}
              onPress={() =>
                linkingService.openEmail(
                  companyInfo.officialEmail,
                  'Merlin Life Care inquiry',
                )
              }
            >
              <MaterialCommunityIcons
                name="email-outline"
                size={24}
                color={colors.primary}
              />
              <Text
                style={styles.quickText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                Email
              </Text>
            </Pressable>
          </View>
          <Text style={styles.label}>What do you need help with?</Text>
          <View style={styles.issueList}>
            {ISSUES.map((item) => {
              const selected = item === issue;
              return (
                <Pressable
                  key={item}
                  onPress={() => {
                    triggerSelection();
                    setIssue(item);
                  }}
                  style={[styles.issueButton, selected && styles.issueSelected]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                >
                  <Text
                    style={[
                      styles.issueText,
                      selected && styles.issueTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                  <MaterialCommunityIcons
                    name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                    size={22}
                    color={selected ? colors.primary : colors.outline}
                  />
                </Pressable>
              );
            })}
          </View>

          <View
            onLayout={(event) => {
              composerYRef.current = event.nativeEvent.layout.y;
            }}
          >
            <View style={styles.composerLabelRow}>
              <Text style={[styles.label, styles.composerLabel]}>
                Flock details
              </Text>
              {focused || keyboardVisible ? (
                <Pressable
                  onPress={() => Keyboard.dismiss()}
                  style={styles.dismissKeyboardPill}
                  accessibilityRole="button"
                  accessibilityLabel="Dismiss keyboard"
                >
                  <MaterialCommunityIcons
                    name="keyboard-close"
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.dismissKeyboardText}>Done</Text>
                </Pressable>
              ) : null}
            </View>
            <TextInput
              value={message}
              onChangeText={(text) => {
                setMessage(text);
                setError('');
              }}
              multiline
              onContentSizeChange={(event) =>
                setComposerHeight(
                  Math.max(
                    124,
                    Math.min(240, event.nativeEvent.contentSize.height + 28),
                  ),
                )
              }
              textAlignVertical="top"
              placeholder="Bird type, flock size, symptoms, product, and current water intake"
              placeholderTextColor={colors.outline}
              style={[
                styles.messageInput,
                { height: composerHeight },
                focused && styles.messageFocused,
              ]}
              onFocus={() => {
                setFocused(true);
                scrollToComposer();
              }}
              onBlur={() => setFocused(false)}
              accessibilityLabel="Flock details"
              aria-invalid={Boolean(error)}
            />
          </View>
          <View style={styles.errorSlot} accessibilityLiveRegion="polite">
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
          <Pressable
            onPress={openWhatsApp}
            style={({ pressed }) => [
              styles.whatsAppButton,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
          >
            <MaterialCommunityIcons
              name="whatsapp"
              size={22}
              color={colors.onPrimary}
            />
            <Text style={styles.whatsAppText}>Continue in WhatsApp</Text>
          </Pressable>

          <Text style={styles.channelsTitle}>Other ways to reach Merlin</Text>
          <View style={styles.channelsGrid}>
            <Channel
              icon="web"
              label="Website"
              value="merlinlifecare.com"
              onPress={() => linkingService.openWebUrl(companyInfo.websiteUrl)}
            />
            <View style={styles.officeRow}>
              <View style={styles.channelIcon}>
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={22}
                  color={colors.primary}
                />
              </View>
              <View style={styles.channelCopy}>
                <Text style={styles.channelLabel}>Office</Text>
                <Text style={styles.channelValue}>
                  {companyInfo.headOfficeAddress}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

type ChannelProps = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  value: string;
  onPress: () => void;
};
function Channel({ icon, label, value, onPress }: ChannelProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.channelRow, pressed && styles.pressed]}
      accessibilityRole="button"
    >
      <View style={styles.channelIcon}>
        <MaterialCommunityIcons name={icon} size={22} color={colors.primary} />
      </View>
      <View style={styles.channelCopy}>
        <Text style={styles.channelLabel}>{label}</Text>
        <Text style={styles.channelValue}>{value}</Text>
      </View>
      <View style={styles.channelArrow}>
        <MaterialCommunityIcons
          name="arrow-top-right"
          size={18}
          color={colors.primary}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  quickContact: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  quickAction: {
    flex: 1,
    minHeight: 86,
    paddingHorizontal: 8,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickText: { ...typography.labelLg, color: colors.primary },
  composerLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 8,
  },
  composerLabel: {
    marginBottom: 0,
  },
  dismissKeyboardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  dismissKeyboardText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 48,
  },
  heroBanner: {
    borderRadius: 28,
    backgroundColor: colors.surfaceContainerLow,
    padding: 18,
    marginBottom: 26,
  },
  intro: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 8,
  },
  label: {
    ...typography.labelLg,
    color: colors.onSurface,
    marginBottom: 10,
  },
  issueList: {
    gap: 10,
    marginBottom: 24,
  },
  issueButton: {
    minHeight: 60,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  issueSelected: {
    borderColor: colors.primary,
    borderWidth: 1,
    backgroundColor: colors.accentSoft,
  },
  issueText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  issueTextSelected: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  messageInput: {
    minHeight: 148,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    padding: 18,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  error: {
    ...typography.bodySm,
    color: colors.error,
    marginTop: 8,
  },
  errorSlot: { minHeight: 28 },
  messageFocused: { borderColor: colors.primary },
  whatsAppButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  whatsAppText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  channelsTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    marginTop: 34,
    marginBottom: 14,
  },
  channelsGrid: {
    gap: 10,
  },
  channelRow: {
    minHeight: 74,
    borderRadius: 22,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  officeRow: {
    minHeight: 74,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  channelCopy: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 10,
  },
  channelLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  channelValue: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  channelArrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
