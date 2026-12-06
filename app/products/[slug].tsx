import { MotionPressable as Pressable } from '../../src/components/common/MotionPressable';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Expandable } from '../../src/components/common/Expandable';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/common/AppHeader';
import { ActionSheet } from '../../src/components/common/ActionSheet';
import { CompositionTable } from '../../src/components/product/CompositionTable';
import { getProductBySlug } from '../../src/data/products';
import { companyInfo } from '../../src/data/company';
import {
  openProductBrochure,
  shareProductBrochure,
} from '../../src/services/brochureService';
import { linkingService } from '../../src/services/linkingService';
import { refinedColors as colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { useHaptics } from '../../src/hooks/useHaptics';
import { useReducedMotion } from '../../src/hooks/useReducedMotion';

export default function ProductDetailScreen() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const insets = useSafeAreaInsets();
  const { width: viewportWidth } = useWindowDimensions();
  const isCompact = viewportWidth < 360;
  const { triggerLight, triggerSelection } = useHaptics();
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const product = getProductBySlug(slug ?? '');
  const [selectedPack, setSelectedPack] = useState(
    product?.packaging[0] ?? '',
  );
  const [brochureSheetOpen, setBrochureSheetOpen] = useState(false);
  const activePack =
    product && product.packaging.includes(selectedPack)
      ? selectedPack
      : (product?.packaging[0] ?? '');

  if (!product) {
    return (
      <View style={styles.screen}>
        <AppHeader tone="refined" showBack title="Product unavailable" />
        <View style={styles.empty}>
          <MaterialCommunityIcons
            name="flask-empty-outline"
            size={44}
            color={colors.error}
          />
          <Text style={styles.emptyTitle}>
            This product could not be found.
          </Text>
          <Pressable
            onPress={() => router.replace('/(tabs)/products')}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Browse products</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const askAboutProduct = () =>
    linkingService.openWhatsApp(
      companyInfo.technicalDeskWhatsApp,
      `Assalam-o-Alaikum Merlin Life Care. I need guidance about ${product.name}${activePack ? `, ${activePack}` : ''}.`,
    );

  const shareProduct = () =>
    Share.share({
      title: `${product.name} | Merlin Life Care`,
      message: `${product.name}: ${product.shortDescription}\n${companyInfo.websiteUrl}`,
    });

  return (
    <View style={styles.screen}>
      <AppHeader
        tone="refined"
        showBack
        title={product.name}
        rightAction={
          <Pressable
            onPress={shareProduct}
            style={({ pressed }) => [
              styles.headerButton,
              pressed && styles.pressed,
            ]}
            accessibilityLabel="Share product"
          >
            <MaterialCommunityIcons
              name="share-variant-outline"
              size={21}
              color={colors.onSurface}
            />
          </Pressable>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: 112 + insets.bottom },
        ]}
      >
        <View style={styles.productStage}>
          <Animated.View
            entering={
              reduced
                ? undefined
                : FadeInDown.duration(280).springify().damping(18).mass(0.8)
            }
            style={[
              styles.imageStage,
              isCompact && styles.imageStageCompact,
            ]}
          >
            <Image
              source={product.image}
              fadeDuration={0}
              resizeMode="contain"
              style={styles.productImage}
              accessibilityLabel={product.name}
            />
          </Animated.View>
          <View style={styles.productCopy}>
            <View>
              <Text style={styles.productType}>{product.type}</Text>
            </View>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productSubtitle}>{product.subtitle}</Text>
          </View>
        </View>

        <View style={styles.compositionPanel}>
          <View style={styles.compositionHeader}>
            <View style={styles.compositionTitleRow}>
              <MaterialCommunityIcons
                name="flask-outline"
                size={22}
                color={colors.primary}
              />
              <Text style={styles.compositionTitle}>Composition</Text>
            </View>
            <View style={styles.compositionBadge}>
              <Text style={styles.compositionBadgeText}>
                {product.composition.length} actives
              </Text>
            </View>
          </View>
          <CompositionTable
            composition={product.composition}
            note={product.compositionNote}
          />
        </View>

        <View style={styles.packSection}>
          <Text style={styles.packLabel}>Select pack size</Text>
          <View style={styles.packRow}>
            {product.packaging.map((pack) => {
              const selected = pack === activePack;
              return (
                <Pressable
                  key={pack}
                  onPress={() => {
                    triggerSelection();
                    setSelectedPack(pack);
                  }}
                  style={[styles.packButton, selected && styles.packSelected]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                >
                  <Text
                    style={[
                      styles.packText,
                      selected && styles.packTextSelected,
                    ]}
                  >
                    {pack}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.bentoPanel}>
          <Text style={styles.sectionTitle}>Dosage</Text>
          {product.dosage.map((item) => (
            <View key={item} style={styles.doseRow}>
              <Text style={styles.doseText}>{item}</Text>
            </View>
          ))}
          <View style={styles.factRow}>
            <Text style={styles.factLabel}>Packaging</Text>
            <Text style={styles.factValue}>{product.packaging.join(', ')}</Text>
          </View>
          {product.withdrawalDays !== undefined ? (
            <View style={styles.factRow}>
              <Text style={styles.factLabel}>Withdrawal</Text>
              <Text style={styles.factValue}>
                {product.withdrawalDays} days
              </Text>
            </View>
          ) : null}
        </View>

        {product.modeOfAction ? (
          <View style={styles.bentoPanel}>
            <Text style={styles.sectionTitle}>How it works</Text>
            <Text style={styles.body}>{product.modeOfAction}</Text>
          </View>
        ) : null}

        <View style={styles.bentoPanel}>
          <Text style={styles.sectionTitle}>Indications</Text>
          {product.indications.map((item) => (
            <Bullet key={item} text={item} />
          ))}
        </View>

        <Expandable title="Benefits">
          {product.benefits.map((item) => (
            <Bullet key={item} text={item} />
          ))}
        </Expandable>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 14) },
        ]}
      >
        <Pressable
          onPress={() => {
            triggerLight();
            setBrochureSheetOpen(true);
          }}
          style={({ pressed }) => [
            styles.brochureButton,
            pressed && styles.pressed,
          ]}
          accessibilityLabel="Open product brochure options"
        >
          <MaterialCommunityIcons
            name="file-pdf-box"
            size={22}
            color={colors.onSurface}
          />
          <Text
            style={styles.brochureText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Brochure
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            triggerLight();
            askAboutProduct();
          }}
          style={({ pressed }) => [styles.askButton, pressed && styles.pressed]}
          accessibilityLabel="Ask about this product"
        >
          <MaterialCommunityIcons
            name="whatsapp"
            size={21}
            color={colors.onPrimary}
          />
          <Text
            style={styles.askText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Ask about this
          </Text>
        </Pressable>
      </View>

      <ActionSheet
        visible={brochureSheetOpen}
        onClose={() => setBrochureSheetOpen(false)}
        label="Close brochure options"
      >
        <View
          style={[
            styles.sheetContent,
            { paddingBottom: Math.max(insets.bottom, 8) },
          ]}
        >
          <View style={styles.sheetHeader}>
            <View style={styles.sheetBadge}>
              <MaterialCommunityIcons
                name="file-pdf-box"
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.sheetTitleWrap}>
              <Text style={styles.sheetTitle}>{product.name} Brochure</Text>
              <Text style={styles.sheetSubtitle}>
                Official product PDF document
              </Text>
            </View>
          </View>

          <View style={styles.sheetOptions}>
            <Pressable
              onPress={() => {
                triggerLight();
                setBrochureSheetOpen(false);
                openProductBrochure(
                  product.brochureAsset,
                  product.brochureFileName ?? `${product.name}.pdf`,
                );
              }}
              style={({ pressed }) => [
                styles.sheetOptionPrimary,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Open in PDF Viewer"
            >
              <View style={styles.sheetOptionIconPrimary}>
                <MaterialCommunityIcons
                  name="open-in-new"
                  size={22}
                  color={colors.onPrimary}
                />
              </View>
              <View style={styles.sheetOptionCopy}>
                <Text style={styles.sheetOptionTitlePrimary}>
                  Open in PDF Viewer
                </Text>
                <Text style={styles.sheetOptionDescPrimary}>
                  View in Google Drive, Acrobat, or default PDF app
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={22}
                color={colors.onPrimary}
              />
            </Pressable>

            <Pressable
              onPress={() => {
                triggerLight();
                setBrochureSheetOpen(false);
                shareProductBrochure(
                  product.brochureAsset,
                  product.brochureFileName ?? `${product.name}.pdf`,
                );
              }}
              style={({ pressed }) => [
                styles.sheetOptionSecondary,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Share or Send PDF"
            >
              <View style={styles.sheetOptionIconSecondary}>
                <MaterialCommunityIcons
                  name="share-variant-outline"
                  size={22}
                  color={colors.primary}
                />
              </View>
              <View style={styles.sheetOptionCopy}>
                <Text style={styles.sheetOptionTitleSecondary}>
                  Share or Send PDF
                </Text>
                <Text style={styles.sheetOptionDescSecondary}>
                  Send via WhatsApp, Email, or save to device
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={22}
                color={colors.onSurfaceVariant}
              />
            </Pressable>

            <Pressable
              onPress={() => {
                triggerSelection();
                setBrochureSheetOpen(false);
              }}
              style={({ pressed }) => [
                styles.sheetCancelButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Cancel"
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </ActionSheet>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={styles.bulletRow}>
      <View style={styles.bulletDot} />
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 14,
  },
  productStage: {
    minHeight: 204,
    borderRadius: 28,
    backgroundColor: colors.primary,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageStage: {
    width: 128,
    height: 168,
    borderRadius: 20,
    backgroundColor: colors.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStageCompact: {
    width: 106,
    height: 148,
  },
  productImage: {
    width: '86%',
    height: '88%',
  },
  productCopy: {
    flex: 1,
    minWidth: 0,
    paddingLeft: 16,
  },
  productType: {
    ...typography.monoSm,
    color: colors.accent,
  },
  productName: {
    ...typography.headlineMd,
    color: colors.onPrimary,
  },
  productSubtitle: {
    ...typography.bodySm,
    color: '#C7D6C8',
    marginTop: 6,
  },
  compositionPanel: {
    marginTop: 18,
    padding: 18,
    borderRadius: 26,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  compositionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 12,
  },
  compositionTitleRow: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  compositionTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    flexShrink: 1,
  },
  compositionBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  compositionBadgeText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  packSection: {
    marginTop: 18,
  },
  packLabel: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
    marginBottom: 8,
  },
  packRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  packButton: {
    minHeight: 44,
    borderRadius: 999,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  packSelected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.primary,
  },
  packText: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
  },
  packTextSelected: {
    color: colors.onSurface,
  },
  section: {
    marginTop: 26,
  },
  bentoPanel: {
    marginTop: 18,
    padding: 20,
    borderRadius: 24,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    marginBottom: 14,
  },
  body: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  bulletDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginTop: 8,
  },
  bulletText: {
    ...typography.bodyMd,
    color: colors.onSurface,
    flex: 1,
  },
  doseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  doseNumber: {
    minWidth: 34,
    height: 28,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doseNumberText: {
    ...typography.monoSm,
    color: colors.onSecondary,
  },
  doseText: {
    ...typography.bodyMd,
    color: colors.onSurface,
    flex: 1,
  },
  factRow: {
    minHeight: 50,
    paddingVertical: 10,
    gap: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    marginTop: 4,
  },
  factLabel: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  factValue: {
    ...typography.monoSm,
    color: colors.onSurface,
    flex: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    paddingHorizontal: 10,
    paddingTop: 10,
    borderRadius: 34,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: 10,
  },
  brochureButton: {
    minWidth: 116,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceContainerLow,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  brochureText: {
    ...typography.labelLg,
    color: colors.onSurface,
    flexShrink: 1,
  },
  askButton: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 26,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  askText: {
    ...typography.labelLg,
    color: colors.onPrimary,
    flexShrink: 1,
  },
  empty: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptyTitle: {
    ...typography.headlineSm,
    color: colors.onSurface,
    textAlign: 'center',
  },
  primaryButton: {
    minHeight: 52,
    paddingHorizontal: 22,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.98 }],
  },
  sheetContent: {
    paddingTop: 6,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 18,
  },
  sheetBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetTitleWrap: {
    flex: 1,
    minWidth: 0,
  },
  sheetTitle: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  sheetSubtitle: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sheetOptions: {
    gap: 12,
  },
  sheetOptionPrimary: {
    minHeight: 74,
    borderRadius: 22,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  sheetOptionIconPrimary: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetOptionCopy: {
    flex: 1,
    minWidth: 0,
  },
  sheetOptionTitlePrimary: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  sheetOptionDescPrimary: {
    ...typography.bodySm,
    color: '#C7D6C8',
    marginTop: 2,
  },
  sheetOptionSecondary: {
    minHeight: 74,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  sheetOptionIconSecondary: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetOptionTitleSecondary: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  sheetOptionDescSecondary: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  sheetCancelButton: {
    minHeight: 50,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  sheetCancelText: {
    ...typography.labelLg,
    color: colors.onSurfaceVariant,
  },
});
