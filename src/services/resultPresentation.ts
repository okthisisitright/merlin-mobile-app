import type { CalculatorResult } from '../types/calculator';

export const RESULT_GUIDANCE = 'Use this estimate with the product brochure and veterinary guidance. Adjust for measured water intake when available.';
export const formatAmount = (value: number, unit: string) => `${value.toLocaleString('en-US')} ${unit}`;
export function buildResultPresentation(result: CalculatorResult) {
  const waterSource = result.input.manualWaterLitres ? 'Measured' : 'Estimated';
  const dose = formatAmount(result.cycleQuantity, result.quantityUnit);
  const water = formatAmount(result.cycleWaterLitres, 'L');
  const cycle = `${result.durationHours} hours`;
  const inputs = [
    ['Concern', result.problem.name],
    ['Birds', `${result.input.birdCategory} · ${result.input.flockCount.toLocaleString('en-US')} birds`],
    ['Average weight', `${result.input.avgWeightKg} kg`],
    ['Cycle', cycle],
    ['Water', `${water} (${waterSource.toLowerCase()})`],
  ];
  const companion = result.complementaryProduct ? {
    product: result.complementaryProduct,
    dose: result.complementaryCycleQuantity !== undefined && result.complementaryQuantityUnit
      ? formatAmount(result.complementaryCycleQuantity, result.complementaryQuantityUnit) : undefined,
    protocol: result.complementaryProtocol,
    indication: result.complementaryIndication,
  } : undefined;
  return {
    product: result.primaryProduct, dose, water, cycle, waterSource, inputs, companion,
    mixing: `Mix ${dose} into ${water} water`,
    packs: `${result.packsRequired} × ${result.primaryPackLabel}`,
    regimen: result.primaryRegimen, administration: result.administrationWindow,
    dailyDose: formatAmount(result.dailyQuantity, result.quantityUnit),
    dailyWater: formatAmount(result.estimatedDailyWaterLitres, 'L'),
    guidance: RESULT_GUIDANCE,
  };
}
export type ResultPresentation = ReturnType<typeof buildResultPresentation>;
export function buildResultWhatsApp(p: ResultPresentation) {
  return [
    'Assalam-o-Alaikum Merlin Life Care. Please review this calculation.',
    ...p.inputs.map(([label, value]) => `${label}: ${value}`),
    `Product: ${p.product.name} — ${p.dose}`,
    `Mixing: ${p.mixing}`,
    `Packs required: ${p.packs}`,
    `Administration: ${p.regimen} (${p.administration})`,
    'Please advise if any adjustment is needed.',
  ].join('\n\n');
}
