import { useMemo, useState } from 'react';
import { products } from '../data/products';
import { Product } from '../types/product';

export function useProductSearch(
  selectedCategory: string,
  setSelectedCategory: (category: string) => void,
  resetKey?: string,
) {
  const [searchQuery, setSearchQuery] = useState('');
  const [previousReset, setPreviousReset] = useState(resetKey);
  // Explicit shortcuts clear the query before paint. Ordinary tab navigation
  // keeps its intent, search, and mounted list.
  if (previousReset !== resetKey) {
    setPreviousReset(resetKey);
    setSearchQuery('');
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((prod: Product) => {
      // Category check
      const matchesCategory =
        selectedCategory.toLowerCase() === 'all' ||
        prod.categories.some(
          (c) => c.toLowerCase() === selectedCategory.toLowerCase(),
        );

      if (!matchesCategory) return false;
      if (!query) return true;

      // Search match checks
      const matchesName = prod.name.toLowerCase().includes(query);
      const matchesSubtitle =
        prod.subtitle?.toLowerCase().includes(query) ?? false;
      const matchesTag = prod.tag?.toLowerCase().includes(query) ?? false;
      const matchesShort = prod.shortDescription.toLowerCase().includes(query);
      const matchesFull = prod.fullDescription.toLowerCase().includes(query);
      const matchesIndications = prod.indications.some((ind) =>
        ind.toLowerCase().includes(query),
      );
      const matchesComposition = prod.composition.some((c) =>
        c.name.toLowerCase().includes(query),
      );

      return (
        matchesName ||
        matchesSubtitle ||
        matchesTag ||
        matchesShort ||
        matchesFull ||
        matchesIndications ||
        matchesComposition
      );
    });
  }, [searchQuery, selectedCategory]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    totalCount: products.length,
    matchCount: filteredProducts.length,
  };
}
