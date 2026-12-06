import React from 'react';
import { useHasCalculatorSession } from '../../src/state/CalculatorSessionProvider';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppHeader } from '../../src/components/common/AppHeader';
import { MotionPressable as Pressable } from '../../src/components/common/MotionPressable';
import { ScreenTransition } from '../../src/components/common/ScreenTransition';
import { ProductMiniCard } from '../../src/components/product/ProductMiniCard';
import { getFeaturedProducts } from '../../src/data/products';
import { teamMembers } from '../../src/data/team';
import { refinedColors as colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { useHaptics } from '../../src/hooks/useHaptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const careNeeds = [
  { label: 'Respiratory', category: 'Respiratory', icon: 'lungs' as const },
  { label: 'Gut health', category: 'Gut Health', icon: 'stomach' as const },
  {
    label: 'Immunity',
    category: 'Immunity',
    icon: 'shield-check-outline' as const,
  },
  {
    label: 'Heat stress',
    category: 'Heat Stress',
    icon: 'thermometer-high' as const,
  },
];
export default function HomeScreen() {
  const router = useRouter(),
    insets = useSafeAreaInsets();
  const { width: viewportWidth } = useWindowDimensions();
  const isCompact = viewportWidth < 360;
  const { triggerLight } = useHaptics();
  const { width, fontScale } = useWindowDimensions();
  const hasSession = useHasCalculatorSession();
  const navigate = (path: string) => {
    triggerLight();
    router.push(path as never);
  };
  const openAll = () => {
    triggerLight();
    router.push({
      pathname: '/(tabs)/products',
      params: { category: 'All', reset: String(Date.now()) },
    });
  };
  return (
    <ScreenTransition variant="fade" style={styles.screen}>
      <AppHeader tone="refined" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: 112 + insets.bottom },
        ]}
      >
        <Pressable
          onPress={() => navigate('/(tabs)/calculator')}
          style={[
            styles.calculatorFeatureCard,
            isCompact && styles.calculatorFeatureCardCompact,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Open flock dosage and water calculator"
        >
          <View style={styles.calculatorCopy}>
            <Text
              style={[
                styles.calculatorTitle,
                isCompact && styles.calculatorTitleCompact,
              ]}
            >
              Flock{'\n'}calculator
            </Text>
            <View style={styles.calculateAction}>
              <Text style={styles.calculateText}>
                {hasSession ? 'Resume calculation' : 'Calculate dose'}
              </Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color={colors.accent}
              />
            </View>
          </View>
          <MaterialCommunityIcons
            name="calculator-variant"
            size={isCompact ? 90 : 112}
            color="#A8CE75"
            style={styles.calculatorGlyph}
          />
        </Pressable>
        <Pressable
          onPress={openAll}
          style={styles.catalogAction}
          accessibilityRole="button"
          accessibilityLabel="Browse all veterinary formulations"
        >
          <MaterialCommunityIcons
            name="flask-outline"
            size={25}
            color={colors.primary}
          />
          <Text style={styles.catalogText}>Product catalog</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={21}
            color={colors.primary}
          />
        </Pressable>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured products</Text>
          <Pressable
            onPress={openAll}
            accessibilityRole="button"
            style={styles.textAction}
          >
            <Text style={styles.link}>View all</Text>
            <MaterialCommunityIcons
              name="arrow-top-right"
              size={18}
              color={colors.primary}
            />
          </Pressable>
        </View>
        <ScrollView
          horizontal
          snapToInterval={282}
          decelerationRate="fast"
          snapToAlignment="start"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}
        >
          {getFeaturedProducts()
            .slice(0, 5)
            .map((product) => (
              <ProductMiniCard key={product.id} product={product} />
            ))}
        </ScrollView>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Find by need</Text>
        </View>
        <View style={styles.careGrid}>
          {careNeeds.map((need) => (
            <Pressable
              key={need.label}
              accessibilityRole="button"
              accessibilityLabel={`Browse ${need.label} products`}
              onPress={() => {
                triggerLight();
                router.push({
                  pathname: '/(tabs)/products',
                  params: {
                    category: need.category,
                    reset: String(Date.now()),
                  },
                });
              }}
              style={styles.careButton}
            >
              <View style={styles.careTopRow}>
                <MaterialCommunityIcons
                  name={need.icon}
                  size={24}
                  color={colors.primary}
                />
                <MaterialCommunityIcons
                  name="arrow-top-right"
                  size={17}
                  color={colors.outline}
                />
              </View>
              <Text style={styles.careText} numberOfLines={2}>
                {need.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          style={styles.teamPanel}
          onPress={() => navigate('/(tabs)/about-us')}
          accessibilityRole="button"
          accessibilityLabel="Meet the Merlin leadership team"
        >
          <View style={styles.avatarStack}>
            {teamMembers.map((member, index) => (
              <Image
                key={member.id}
                source={member.image}
                style={[styles.avatar, index > 0 && styles.avatarOverlap]}
                accessibilityLabel={member.name}
              />
            ))}
          </View>
          <Text style={styles.teamTitle}>Meet Merlin</Text>
          <MaterialCommunityIcons
            name="arrow-top-right"
            size={20}
            color={colors.primary}
          />
        </Pressable>
        <View style={[styles.helpRow, (width < 350 || fontScale > 1.25) && styles.helpRowStacked]}>
          {[
            {
              title: 'Guides',
              icon: 'book-open-page-variant-outline' as const,
              path: '/faq',
            },
            {
              title: 'Ask support',
              icon: 'whatsapp' as const,
              path: '/contact',
            },
          ].map((item) => (
            <Pressable
              key={item.path}
              onPress={() => navigate(item.path)}
              style={styles.helpButton}
              accessibilityRole="button"
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={22}
                color={colors.primary}
              />
              <Text
                style={styles.helpText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                {item.title}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </ScreenTransition>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 12 },
  calculatorFeatureCard: {
    marginHorizontal: 22,
    minHeight: 204,
    borderRadius: 28,
    backgroundColor: colors.graphite,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  calculatorFeatureCardCompact: {
    padding: 20,
    minHeight: 188,
  },
  calculatorCopy: { flex: 1, minWidth: 0, paddingRight: 8, zIndex: 1 },
  calculatorTitle: {
    ...typography.headlineLg,
    fontSize: 30,
    lineHeight: 34,
    color: '#FFFFFF',
  },
  calculatorTitleCompact: {
    fontSize: 26,
    lineHeight: 31,
  },
  calculateAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    minHeight: 32,
  },
  calculateText: { ...typography.labelLg, color: '#D4E9BA', flexShrink: 1 },
  calculatorGlyph: { marginRight: -8, marginLeft: 4, flexShrink: 0 },
  catalogAction: {
    marginHorizontal: 22,
    marginTop: 14,
    minHeight: 64,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  catalogText: { ...typography.headlineSm, flex: 1, color: colors.onSurface },
  sectionHeader: {
    paddingHorizontal: 22,
    marginTop: 28,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  sectionTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    flexShrink: 1,
  },
  textAction: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  link: { ...typography.labelMd, color: colors.primary },
  featuredRow: { paddingLeft: 22, paddingRight: 8 },
  careGrid: {
    paddingHorizontal: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  careButton: {
    width: '48.2%',
    minHeight: 92,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.surfaceBright,
    justifyContent: 'space-between',
    gap: 10,
  },
  careTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  careText: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  teamPanel: {
    marginHorizontal: 22,
    marginTop: 28,
    padding: 16,
    minHeight: 80,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLow,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarStack: { flexDirection: 'row', flexShrink: 0 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.background,
  },
  avatarOverlap: { marginLeft: -12 },
  teamTitle: {
    ...typography.headlineSm,
    flex: 1,
    minWidth: 0,
    color: colors.onSurface,
  },
  helpRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 22,
    marginTop: 12,
  },
  helpRowStacked: { flexDirection: 'column' },
  helpButton: {
    flexGrow: 1,
    minWidth: 0,
    minHeight: 68,
    borderRadius: 20,
    backgroundColor: colors.surfaceBright,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  helpText: { ...typography.labelLg, color: colors.onSurface, flexShrink: 1 },
});
