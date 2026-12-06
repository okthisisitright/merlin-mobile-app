import { ImageSourcePropType } from 'react-native';

export interface CompositionItem {
  name: string;
  amount: string;
  standard?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  type: string; // 'Oral Liquid' | 'Oral Powder'
  subtitle?: string; // 'Avian Bronchodilator', 'Immunity Booster'
  tag?: string; // 'Post-Vaccination', 'Heat Stress', 'Gut Health'
  shortDescription: string;
  fullDescription: string;
  modeOfAction?: string;
  image: ImageSourcePropType;
  categories: string[];
  composition: CompositionItem[];
  compositionNote?: string;
  indications: string[];
  benefits: string[];
  packaging: string[];
  dosage: string[];
  withdrawalDays?: number;
  targetPh?: string;
  brochureFileName?: string;
  brochureAsset: number;
  brochurePages?: [ImageSourcePropType, ImageSourcePropType];
  featured?: boolean;
  colorAccent?: string;
}
