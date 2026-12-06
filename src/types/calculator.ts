import { Product } from './product';

export type BirdCategory = 'Broiler' | 'Layer' | 'Breeder' | 'Desi';
export type DoseUnit = 'ml' | 'g';

export interface ClinicalProblem {
  id: string;
  name: string;
  shortDescription: string;
  icon: string;
  category: string;
}

export interface RecommendationRule {
  id: string;
  conditionId: string;
  primaryProductId: string;
  primaryRegimenEn: string;
  primaryRegimenUr?: string;
  administrationWindow: string;
  dosePerLiter: number;
  doseUnit: DoseUnit;
  courseDays: number;
  packQuantity: number;
  packUnit: DoseUnit;
  complementaryProductId?: string;
  complementaryRegimenEn?: string;
  complementaryDosePerLiter?: number;
  complementaryDoseUnit?: DoseUnit;
  complementaryIndication?: string;
  notes?: string;
}

export interface CalculatorInput {
  birdCategory: BirdCategory;
  problemId: string;
  flockCount: number;
  avgWeightKg: number;
  durationHours?: number;
  manualWaterLitres?: number;
}

export interface CalculatorResult {
  input: CalculatorInput;
  problem: ClinicalProblem;
  durationHours: number;
  estimatedDailyWaterLitres: number;
  cycleWaterLitres: number;
  waterIntakePerBirdMl: number;
  primaryProduct: Product;
  dailyQuantity: number;
  cycleQuantity: number;
  courseQuantity: number;
  packsRequired: number;
  quantityUnit: DoseUnit;
  primaryPackLabel: string;
  primaryRegimen: string;
  administrationWindow: string;
  complementaryProduct?: Product;
  complementaryProtocol?: string;
  complementaryDailyQuantity?: number;
  complementaryCycleQuantity?: number;
  complementaryQuantityUnit?: DoseUnit;
  complementaryIndication?: string;
}
