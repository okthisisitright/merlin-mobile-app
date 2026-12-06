import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/common/AppHeader';
import { ScreenTransition } from '../../src/components/common/ScreenTransition';
import { Expandable } from '../../src/components/common/Expandable';
import { MotionPressable as Pressable } from '../../src/components/common/MotionPressable';
import { teamMembers } from '../../src/data/team';
import { companyInfo } from '../../src/data/company';
import { refinedColors as c } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';

export default function AboutUsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, fontScale } = useWindowDimensions();
  const stackActions = width < 370 || fontScale > 1.25;
  return (
    <ScreenTransition variant="fade" style={s.screen}>
      <AppHeader tone="refined" title="About Merlin" />
      <ScrollView
        contentContainerStyle={[
          s.content,
          { paddingBottom: 116 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {teamMembers.map((member, index) => {
          const split = member.bio.indexOf('.') + 1;
          return (
            <View key={member.id} style={s.profileBlock}>
              <View style={s.profileCard}>
                <View style={[s.portraitStage, index === 0 && s.firstPortrait]}>
                  <Image
                    source={member.image}
                    style={s.portrait}
                    resizeMode="cover"
                    accessibilityLabel={member.name}
                  />
                </View>
                <View style={s.identity}>
                  <Text style={s.name}>{member.name}</Text>
                  <Text style={s.role}>{member.title}</Text>
                </View>
                <Text style={s.bio}>{member.bio.slice(0, split)}</Text>
                <Expandable title="Read full statement">
                  <Text style={s.bio}>{member.bio.slice(split).trim()}</Text>
                </Expandable>
              </View>
              {member.isContactable ? (
                <Pressable
                  style={s.contactButton}
                  onPress={() => router.push('/contact')}
                  accessibilityLabel={`Contact ${member.name}`}
                >
                  <MaterialCommunityIcons
                    name="whatsapp"
                    size={22}
                    color={c.onPrimary}
                  />
                  <Text style={s.contactButtonText}>Contact {member.name}</Text>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={20}
                    color={c.accent}
                  />
                </Pressable>
              ) : null}
            </View>
          );
        })}

        <View style={s.companyBox}>
          <View style={s.companyHeader}>
            <View style={s.companyBadge}>
              <MaterialCommunityIcons
                name="shield-check-outline"
                size={22}
                color={c.accent}
              />
            </View>
            <View style={s.companyTitleWrap}>
              <Text style={s.footerTitle}>{companyInfo.name}</Text>
              <Text style={s.footerTagline}>{companyInfo.subheading}</Text>
            </View>
          </View>

          <View style={s.infoList}>
            <View style={s.infoRow}>
              <View style={s.infoIconWrap}>
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={20}
                  color={c.accent}
                />
              </View>
              <View style={s.infoTextWrap}>
                <Text style={s.infoLabel}>Head Office</Text>
                <Text style={s.infoValue}>{companyInfo.headOfficeAddress}</Text>
              </View>
            </View>

            <View style={s.infoRow}>
              <View style={s.infoIconWrap}>
                <MaterialCommunityIcons
                  name="phone-outline"
                  size={20}
                  color={c.accent}
                />
              </View>
              <View style={s.infoTextWrap}>
                <Text style={s.infoLabel}>Official Helpline</Text>
                <Text style={s.infoValue}>{companyInfo.displayLandline}</Text>
              </View>
            </View>
          </View>

          <View style={[s.actions, stackActions && s.actionsStacked]}>
            <Pressable
              style={s.actionCard}
              onPress={() => router.push('/faq')}
              accessibilityLabel="Open poultry guides"
            >
              <MaterialCommunityIcons
                name="book-open-page-variant-outline"
                size={21}
                color={c.primary}
              />
              <Text
                style={s.actionText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.84}
              >
                Guides
              </Text>
              <MaterialCommunityIcons
                name="arrow-top-right"
                size={16}
                color={c.primary}
              />
            </Pressable>
            <Pressable
              style={[s.actionCard, s.supportActionCard]}
              onPress={() => router.push('/contact')}
              accessibilityLabel="Open veterinary support"
            >
              <MaterialCommunityIcons
                name="whatsapp"
                size={21}
                color={c.primary}
              />
              <Text
                style={s.actionText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.84}
              >
                Support
              </Text>
              <MaterialCommunityIcons
                name="arrow-top-right"
                size={16}
                color={c.primary}
              />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenTransition>
  );
}

const s = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: c.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 132,
  },
  profileBlock: {
    marginBottom: 28,
  },
  profileCard: {
    backgroundColor: c.surfaceBright,
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: c.border,
  },
  portraitStage: {
    aspectRatio: 1,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: c.surfaceContainerLow,
  },
  firstPortrait: {
    aspectRatio: 1,
  },
  portrait: {
    width: '100%',
    height: '100%',
  },
  identity: {
    marginTop: 18,
    marginBottom: 12,
    gap: 4,
  },
  name: {
    ...typography.headlineLg,
    color: c.graphite,
  },
  role: {
    ...typography.labelLg,
    color: c.primary,
  },
  bio: {
    ...typography.bodyLg,
    color: c.onSurfaceVariant,
    marginBottom: 14,
  },
  contactButton: {
    marginTop: 12,
    minHeight: 56,
    borderRadius: 20,
    backgroundColor: c.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  contactButtonText: {
    ...typography.labelLg,
    color: c.onPrimary,
    flex: 1,
    flexShrink: 1,
  },
  companyBox: {
    marginTop: 8,
    borderRadius: 28,
    backgroundColor: c.primary,
    padding: 22,
    gap: 20,
  },
  companyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  companyBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(148, 201, 61, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyTitleWrap: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  footerTitle: {
    ...typography.headlineMd,
    color: c.onPrimary,
  },
  footerTagline: {
    ...typography.bodySm,
    color: '#C7D6C8',
  },
  infoList: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    padding: 16,
    gap: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    flexShrink: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextWrap: {
    flex: 1,
    minWidth: 0,
  },
  infoLabel: {
    ...typography.bodySm,
    color: '#B8CBB9',
  },
  infoValue: {
    ...typography.labelLg,
    color: '#FFFFFF',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionsStacked: { flexDirection: 'column' },
  actionCard: {
    minHeight: 54,
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 0,
    borderRadius: 18,
    backgroundColor: c.surfaceBright,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  supportActionCard: {
    backgroundColor: '#E5F2CE',
  },
  actionText: {
    ...typography.labelLg,
    color: c.graphite,
    flex: 1,
    minWidth: 0,
  },
});
