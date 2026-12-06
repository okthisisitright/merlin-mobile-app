import type { BirdCategory } from '../types/calculator';

export const initialCalculatorSession = {
  step: 0, problemId: 'respiratory_crd', birdCategory: 'Broiler' as BirdCategory,
  flockCount: '10000', avgWeightKg: '1.45', durationHours: '24', manualWaterLitres: '', started: false,
};
export type CalculatorSession = typeof initialCalculatorSession;
export type SessionAction = { type: 'update'; patch: Partial<Omit<CalculatorSession, 'started'>> } | { type: 'reset' };
export function calculatorSessionReducer(state: CalculatorSession, action: SessionAction): CalculatorSession {
  if (action.type === 'reset') return { ...initialCalculatorSession };
  return { ...state, ...action.patch, step: Math.max(0, Math.min(5, action.patch.step ?? state.step)), started: true };
}
