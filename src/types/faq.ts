export type FAQCategory = 'all' | 'product' | 'water' | 'storage' | 'troubleshooting';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  categoryLabel: string;
  tagEn: string;
  tagUr?: string;
  iconName: string;
  questionEn: string;
  answerEn: string;
  questionUr: string;
  answerUr: string;
  metadata?: {
    targetPh?: string;
    duration?: string;
    dosage?: string;
  };
}
