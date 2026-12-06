import { CalculatorInput, CalculatorResult, DoseUnit } from '../types/calculator';
import { clinicalProblems, recommendationRules } from '../data/calculatorRules';
import { products } from '../data/products';

export function calculateDailyWaterConsumption(
  flockCount: number,
  avgWeightKg: number,
  birdCategory: string,
  manualLitres?: number,
  durationHours = 24
): {
  totalLitres: number;
  dailyLitres: number;
  suggestedLitres: number;
  perBirdMl: number;
} {
  const intakeByCategory: Record<string, number> = {
    Broiler: 180,
    Layer: 190,
    Breeder: 160,
    Desi: 150,
  };
  const safeFlock = Math.max(flockCount, 0);
  const safeHours = durationHours > 0 ? durationHours : 24;
  const perBirdMl = Math.min(
    Math.max(Math.round(avgWeightKg * (intakeByCategory[birdCategory] ?? 180)), 60),
    450
  );
  const dailyLitres = Math.round((safeFlock * perBirdMl) / 1000);
  const suggestedLitres =
    safeFlock > 0 ? Math.max(Math.round((dailyLitres * safeHours) / 24), 1) : 0;

  if (manualLitres && manualLitres > 0) {
    const roundedManual = Math.round(manualLitres);
    const effectiveDaily = Math.max(Math.round((roundedManual * 24) / safeHours), 1);
    return {
      totalLitres: roundedManual,
      dailyLitres: effectiveDaily,
      suggestedLitres,
      perBirdMl: Math.round((effectiveDaily * 1000) / Math.max(safeFlock, 1)),
    };
  }

  return {
    totalLitres: suggestedLitres,
    dailyLitres,
    suggestedLitres,
    perBirdMl,
  };
}

function formatPackLabel(quantity: number, unit: DoseUnit, productType: string): string {
  if (unit === 'ml' && quantity >= 1000) return `${quantity / 1000} L Bottle`;
  if (unit === 'g' && quantity >= 1000) return `${quantity / 1000} kg Pack`;
  return `${quantity} ${unit} ${productType === 'Oral Powder' ? 'Pack' : 'Bottle'}`;
}

export function calculateMedicineDosage(input: CalculatorInput): CalculatorResult | null {
  if (input.flockCount <= 0 || input.avgWeightKg <= 0) return null;
  const problem = clinicalProblems.find((item) => item.id === input.problemId);
  const rule = recommendationRules.find((item) => item.conditionId === input.problemId);
  if (!problem || !rule) return null;
  const primaryProduct = products.find((item) => item.id === rule.primaryProductId);
  if (!primaryProduct) return null;

  const durationHours =
    input.durationHours && input.durationHours > 0 ? input.durationHours : 24;

  const { totalLitres: cycleWaterLitres, dailyLitres, perBirdMl } =
    calculateDailyWaterConsumption(
      input.flockCount,
      input.avgWeightKg,
      input.birdCategory,
      input.manualWaterLitres,
      durationHours
    );

  const dailyQuantity = Math.max(Math.round(dailyLitres * rule.dosePerLiter), 1);
  const cycleQuantity = Math.max(Math.round(cycleWaterLitres * rule.dosePerLiter), 1);
  const courseQuantity =
    input.durationHours && input.durationHours > 0
      ? cycleQuantity
      : dailyQuantity * rule.courseDays;
  const packsRequired = Math.max(Math.ceil(courseQuantity / rule.packQuantity), 1);

  const complementaryProduct = rule.complementaryProductId
    ? products.find((item) => item.id === rule.complementaryProductId)
    : undefined;
  const complementaryDailyQuantity = rule.complementaryDosePerLiter
    ? Math.max(Math.round(dailyLitres * rule.complementaryDosePerLiter), 1)
    : undefined;
  const complementaryCycleQuantity = rule.complementaryDosePerLiter
    ? Math.max(Math.round(cycleWaterLitres * rule.complementaryDosePerLiter), 1)
    : undefined;

  return {
    input: { ...input, durationHours },
    problem,
    durationHours,
    estimatedDailyWaterLitres: dailyLitres,
    cycleWaterLitres,
    waterIntakePerBirdMl: perBirdMl,
    primaryProduct,
    dailyQuantity,
    cycleQuantity,
    courseQuantity,
    packsRequired,
    quantityUnit: rule.doseUnit,
    primaryPackLabel: formatPackLabel(rule.packQuantity, rule.packUnit, primaryProduct.type),
    primaryRegimen: rule.primaryRegimenEn,
    administrationWindow: rule.administrationWindow,
    complementaryProduct,
    complementaryProtocol: rule.complementaryRegimenEn,
    complementaryDailyQuantity,
    complementaryCycleQuantity,
    complementaryQuantityUnit: rule.complementaryDoseUnit,
    complementaryIndication: rule.complementaryIndication,
  };
}
