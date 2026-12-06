import { MotionPressable as Pressable } from '../../src/components/common/MotionPressable';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ActionSheet } from '../../src/components/common/ActionSheet';
import { AppHeader } from '../../src/components/common/AppHeader';
import { ScreenTransition } from '../../src/components/common/ScreenTransition';
import { ProductCard } from '../../src/components/product/ProductCard';
import { EmptyState } from '../../src/components/common/EmptyState';
import { products } from '../../src/data/products';
import { useProductSearch } from '../../src/hooks/useProductSearch';
import { useKeyboardLayout } from '../../src/hooks/useKeyboardVisible';
import { refinedColors as colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { useHaptics } from '../../src/hooks/useHaptics';

const CATEGORIES = [
  'All',
  'Respiratory',
  'Gut Health',
  'Immunity',
  'Heat Stress',
  'Renal Care',
  'Liver Health',
  'Toxin Binder',
  'Vitamins & Minerals',
];

export default function ProductsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string; reset?: string }>();
  const listRef = useRef<FlatList<(typeof products)[number]>>(null);
  const insets = useSafeAreaInsets();
  const { keyboardVisible, keyboardOverlap, onContainerLayout } =
    useKeyboardLayout();
  const { triggerSelection } = useHaptics();
  const [searchVisible, setSearchVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const initialCat =
    typeof params.category === 'string' && params.category.trim().length > 0
      ? params.category.trim()
      : 'All';
  const [pendingCategory, setPendingCategory] = useState(initialCat);
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
  } = useProductSearch(
    initialCat,
    useCallback((category: string) => router.setParams({ category }), [router]),
    params.reset,
  );
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [params.reset, selectedCategory]);

  const activeFilter = selectedCategory.toLowerCase() !== 'all';
  const gridData = useMemo(() => filteredProducts, [filteredProducts]);
  const renderProduct = ({ item }: { item: (typeof products)[number] }) => (
    <View style={styles.gridItem}>
      <ProductCard product={item} />
    </View>
  );

  const headerActions = (
    <View style={styles.headerActions}>
      <Pressable
        onPress={() => {
          setSearchVisible((value) => {
            if (value) Keyboard.dismiss();
            return !value;
          });
        }}
        style={({ pressed }) => [
          styles.headerButton,
          pressed && styles.pressed,
        ]}
        accessibilityLabel="Search products"
        accessibilityRole="button"
      >
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color={colors.onSurface}
        />
        {searchQuery ? <View style={styles.activeDot} /> : null}
      </Pressable>
      <Pressable
        onPress={() => {
          Keyboard.dismiss();
          setPendingCategory(selectedCategory);
          setFilterModalVisible(true);
        }}
        style={({ pressed }) => [
          styles.headerButton,
          pressed && styles.pressed,
        ]}
        accessibilityLabel="Filter products"
        accessibilityRole="button"
      >
        <MaterialCommunityIcons
          name="tune-variant"
          size={21}
          color={colors.onSurface}
        />
        {activeFilter ? <View style={styles.activeDot} /> : null}
      </Pressable>
    </View>
  );

  const listHeader = (
    <View style={styles.catalogTopBlock}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quickFilterStrip}
      >
        {CATEGORIES.map((category) => {
          const selected =
            selectedCategory.toLowerCase() === category.toLowerCase();
          return (
            <Pressable
              key={category}
              onPress={() => {
                triggerSelection();
                setSelectedCategory(category);
              }}
              style={[styles.quickChip, selected && styles.quickChipSelected]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              {selected ? <View style={styles.quickChipDot} /> : null}
              <Text
                style={[
                  styles.quickChipText,
                  selected && styles.quickChipTextSelected,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.metaBar}>
        <Text style={styles.metaCount}>{gridData.length} formulations</Text>
        {activeFilter || searchQuery ? (
          <Pressable
            onPress={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            style={styles.resetPill}
          >
            <Text style={styles.resetPillText}>Reset</Text>
          </Pressable>
        ) : (
          <Text style={styles.metaRight}>Catalog</Text>
        )}
      </View>
    </View>
  );

  return (
    <ScreenTransition variant="fade" style={styles.screen}>
      <View style={styles.screen} onLayout={onContainerLayout}>
        <AppHeader tone="refined" title="Products" rightAction={headerActions} />
        {searchVisible ? (
          <View style={styles.inlineSearch}>
            <MaterialCommunityIcons
              name="magnify"
              size={22}
              color={colors.primary}
            />
            <TextInput
              autoFocus
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Product, ingredient, or concern"
              placeholderTextColor={colors.outline}
              returnKeyType="search"
              blurOnSubmit
              onSubmitEditing={() => Keyboard.dismiss()}
              style={styles.inlineInput}
              accessibilityLabel="Search catalog"
            />
            <Pressable
              onPress={() => {
                Keyboard.dismiss();
                setSearchQuery('');
                setSearchVisible(false);
              }}
              style={styles.inlineCloseBtn}
              accessibilityLabel="Close search"
            >
              <MaterialCommunityIcons
                name="close"
                size={22}
                color={colors.primary}
              />
            </Pressable>
          </View>
        ) : null}
        {gridData.length ? (
          <FlatList
            ref={listRef}
            data={gridData}
            keyExtractor={(item) => item.id}
            renderItem={renderProduct}
            ListHeaderComponent={listHeader}
            numColumns={2}
            initialNumToRender={products.length}
            maxToRenderPerBatch={products.length}
            windowSize={21}
            removeClippedSubviews={false}
            columnWrapperStyle={styles.gridRow}
            contentContainerStyle={[
              styles.gridContent,
              {
                paddingBottom:
                  (keyboardVisible ? 28 : 116 + insets.bottom) +
                  keyboardOverlap,
              },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          />
        ) : (
          <ScrollView
            style={styles.emptyWrap}
            contentContainerStyle={[
              styles.emptyScrollContent,
              {
                paddingBottom:
                  (keyboardVisible ? 28 : 116 + insets.bottom) +
                  keyboardOverlap,
              },
            ]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            {listHeader}
            <EmptyState
              icon="search-off"
              title="No products found"
              message="Try another product name or clear the active category."
              actionTitle="Clear filters"
              onActionPress={() => {
                Keyboard.dismiss();
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            />
          </ScrollView>
        )}
      </View>

      <ActionSheet visible={filterModalVisible} onClose={() => setFilterModalVisible(false)} label="Close filters">
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, 24) },
            ]}
          >
            <Text style={styles.sheetTitle}>Filter by care need</Text>
            <ScrollView style={{maxHeight:360}} contentContainerStyle={styles.categoryGrid}>
              {CATEGORIES.map((category) => {
                const selected =
                  pendingCategory.toLowerCase() === category.toLowerCase();
                return (
                  <Pressable
                    key={category}
                    onPress={() => setPendingCategory(category)}
                    style={[
                      styles.categoryButton,
                      selected && styles.categorySelected,
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.categoryTextSelected,
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
            <View style={styles.sheetActions}>
              <Pressable
                onPress={() => setPendingCategory('All')}
                style={styles.clearFilter}
                accessibilityRole="button"
              >
                <Text style={styles.clearFilterText}>Clear</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setSelectedCategory(pendingCategory);
                  setFilterModalVisible(false);
                }}
                style={styles.applyFilter}
                accessibilityRole="button"
              >
                <Text style={styles.applyFilterText}>Apply filters</Text>
              </Pressable>
            </View>
          </View>
      </ActionSheet>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  inlineSearch: {
    marginHorizontal: 22,
    marginVertical: 10,
    paddingHorizontal: 14,
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  inlineInput: {
    ...typography.bodyMd,
    flex: 1,
    width: 0,
    minWidth: 0,
    minHeight: 50,
    color: colors.onSurface,
    outlineWidth: 0,
  },
  inlineCloseBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  headerButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDot: {
    position: 'absolute',
    right: 9,
    top: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  catalogTopBlock: {
    marginBottom: 16,
  },
  quickFilterStrip: {
    paddingVertical: 4,
    gap: 8,
  },
  quickChip: {
    minHeight: 40,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  quickChipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  quickChipText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  quickChipTextSelected: {
    color: colors.onPrimary,
  },
  metaBar: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaCount: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
  },
  metaRight: {
    ...typography.monoSm,
    color: colors.outline,
  },
  resetPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  resetPillText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  gridContent: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 128,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  gridItem: {
    width: '48.2%',
  },
  emptyWrap: {
    flex: 1,
  },
  emptyScrollContent: {
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  searchScreen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchHeader: {
    minHeight: 74,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalClose: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchField: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  clearButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResults: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 40,
  },
  sheetBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlayDark,
  },
  sheet: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.surfaceBright,
    paddingTop: 8,
  },
  sheetHandle: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.outlineVariant,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
    marginBottom: 18,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryButton: {
    minHeight: 46,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  categorySelected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.primary,
  },
  categoryText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  categoryTextSelected: {
    color: colors.onSurface,
  },
  sheetActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
  },
  clearFilter: {
    minWidth: 96,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearFilterText: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  applyFilter: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  applyFilterText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }],
  },
});
