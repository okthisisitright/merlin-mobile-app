import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import ts from 'typescript';
import test from 'node:test';

// Load the actual engine and product rules; image/PDF imports are asset handles.
const cache = new Map();
function load(path) {
  if (/\.(webp|png|jpg|pdf)$/.test(path)) return path;
  const absolute = extname(path) ? path : `${path}.ts`;
  if (cache.has(absolute)) return cache.get(absolute);
  const module = { exports: {} };
  cache.set(absolute, module.exports);
  const { outputText } = ts.transpileModule(readFileSync(absolute, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  vm.runInNewContext(
    outputText,
    {
      module,
      exports: module.exports,
      require: (name) => load(resolve(dirname(absolute), name)),
    },
    { filename: absolute },
  );
  return module.exports;
}
const { calculateDailyWaterConsumption: water, calculateMedicineDosage: dose } =
  load(
    fileURLToPath(
      new URL('../src/services/calculatorEngine.ts', import.meta.url),
    ),
  );

test('Calculator retains water estimates for bird categories and treatment hours', () => {
  assert.equal(water(1000, 1, 'Broiler').totalLitres, 180);
  assert.equal(water(1000, 1, 'Layer').totalLitres, 190);
  assert.equal(water(1000, 1, 'Breeder').totalLitres, 160);
  assert.equal(water(1000, 1, 'Desi').totalLitres, 150);
  assert.equal(water(1000, 1, 'Broiler', undefined, 12).totalLitres, 90);
  assert.equal(water(1000, 1, 'Broiler', undefined, 48).totalLitres, 360);
});
test('Calculator preserves manual water override and ml/g results', () => {
  const input = {
    problemId: 'gut_enteritis',
    birdCategory: 'Broiler',
    flockCount: 1000,
    avgWeightKg: 1,
    durationHours: 12,
    manualWaterLitres: 100,
  };
  const liquid = dose(input);
  assert.equal(liquid.quantityUnit, 'ml');
  assert.equal(liquid.cycleWaterLitres, 100);
  assert.equal(liquid.cycleQuantity, 40);
  assert.equal(liquid.dailyQuantity, 80);
  assert.equal(liquid.courseQuantity, 40);
  const powder = dose({ ...input, problemId: 'renal_congestion' });
  assert.equal(powder.quantityUnit, 'g');
  assert.equal(powder.cycleQuantity, 40);
  assert.equal(powder.primaryProduct.name, 'Renoguard Flush');
});
test('Calculator preserves invalid-input handling', () => {
  const input = {
    problemId: 'gut_enteritis',
    birdCategory: 'Broiler',
    flockCount: 1000,
    avgWeightKg: 1,
  };
  assert.equal(dose({ ...input, flockCount: 0 }), null);
  assert.equal(dose({ ...input, avgWeightKg: 0 }), null);
  assert.equal(dose({ ...input, problemId: 'missing' }), null);
});
