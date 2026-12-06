import { MotionPressable as Pressable } from '../common/MotionPressable';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Product } from '../../types/product';
import { refinedColors as colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useHaptics } from '../../hooks/useHaptics';

export const ProductMiniCard = React.memo(function ProductMiniCard({ product }: { product: Product }) {
  const router = useRouter();
  const { triggerLight } = useHaptics();

  return (
    <Pressable
      onPress={() => {
        triggerLight();
        router.push({
          pathname: '/products/[slug]',
          params: { slug: product.slug },
        });
      }}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`View ${product.name}`}
    >
      <View style={styles.imageStage}>
        <View style={styles.image}>
          <Image
            source={product.image}
            fadeDuration={0}
            style={styles.fullImage}
            resizeMode="contain"
            accessibilityLabel={product.name}
          />
        </View>
      </View>
      <View style={styles.copy}>
        <View style={styles.topRow}>
          <View style={styles.categoryWrap}>
            <Text style={styles.categoryText} numberOfLines={1}>
              {product.categories[0] ?? product.type}
            </Text>
          </View>
          <View style={styles.arrowPlain}>
            <MaterialCommunityIcons
              name="arrow-top-right"
              size={16}
              color={colors.primary}
            />
          </View>
        </View>
        <View style={styles.bottomCopy}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.use} numberOfLines={2}>
            {product.tag || product.subtitle}
          </Text>
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    width: 268,
    minHeight: 158,
    padding: 12,
    marginRight: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    flexDirection: 'row',
  },
  imageStage: {
    width: 96,
    height: 132,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '86%',
    height: '86%',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  copy: {
    flex: 1,
    minWidth: 0,
    paddingLeft: 12,
    paddingVertical: 2,
    position: 'relative',
    justifyContent: 'center',
  },
  topRow: {
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  categoryWrap: {
    flex: 1,
    minWidth: 0,
  },
  categoryText: {
    ...typography.labelSm,
    color: colors.primary,
  },
  arrowPlain: {
    width: 24,
    height: 24,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomCopy: {
    marginTop: 0,
  },
  name: {
    ...typography.headlineSm,
    lineHeight: 22,
    color: colors.onSurface,
  },
  use: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 3,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.98 }],
  },
});
