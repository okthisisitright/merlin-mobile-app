import { useMemo, useState } from 'react';
import { faqs } from '../data/faqs';
import { FAQCategory, FAQItem } from '../types/faq';

export function useFAQSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory>('all');
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqs.filter((item: FAQItem) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const matchesEn =
        item.questionEn.toLowerCase().includes(query) ||
        item.answerEn.toLowerCase().includes(query) ||
        item.tagEn.toLowerCase().includes(query);

      const matchesUr =
        item.questionUr.toLowerCase().includes(query) ||
        item.answerUr.toLowerCase().includes(query) ||
        (item.tagUr && item.tagUr.toLowerCase().includes(query));

      return matchesEn || matchesUr;
    });
  }, [searchQuery, selectedCategory]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    language,
    setLanguage,
    filteredFaqs,
    totalCount: faqs.length,
    matchCount: filteredFaqs.length,
  };
}
