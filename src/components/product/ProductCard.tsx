import { MotionPressable as Pressable } from '../common/MotionPressable';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Product } from '../../types/product';
import { refinedColors as colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useHaptics } from '../../hooks/useHaptics';

export const ProductCard = React.memo(function ProductCard({ product }: { product: Product }) {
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
        <View style={styles.cornerArrow}>
          <MaterialCommunityIcons
            name="arrow-top-right"
            size={16}
            color={colors.onSurface}
          />
        </View>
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
      <View style={styles.content}>
        <Text style={styles.category} numberOfLines={1}>
          {product.categories[0] ?? product.type}
        </Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.use} numberOfLines={2}>
          {product.tag || product.subtitle}
        </Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 248,
    borderRadius: 24,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    justifyContent: 'flex-start',
  },
  imageStage: {
    height: 148,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 18,
  },
  cornerArrow: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '80%',
    height: '84%',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 6,
  },
  category: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  name: {
    ...typography.headlineSm,
    lineHeight: 22,
    color: colors.onSurface,
    marginTop: 2,
  },
  use: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.98 }],
  },
});
