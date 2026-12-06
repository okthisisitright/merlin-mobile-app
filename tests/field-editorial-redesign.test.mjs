import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('botanical theme uses sage mist, forest cypress, and sprout lime tokens', async () => {
  const colors = await read('src/theme/colors.ts');

  assert.match(colors, /background:\s*'#F2F6EE'/);
  assert.match(colors, /onSurface:\s*'#132014'/);
  assert.match(colors, /accent:\s*'#94C93D'/);
  assert.doesNotMatch(colors, /#2457E6/);
});

test('primary navigation contains four tabs and a raised calculator action', async () => {
  const tabs = await read('app/(tabs)/_layout.tsx');

  for (const route of ['home', 'products', 'calculator', 'about-us']) {
    assert.match(tabs, new RegExp(`name="${route}"`));
  }
  assert.doesNotMatch(tabs, /name="more"/);
  const dock = await read('src/components/navigation/SculptedTabBar.tsx');
  assert.match(dock, /MaterialCommunityIcons/);
  assert.match(tabs, /SculptedTabBar/);
});

test('calculator contracts are unit aware and omit unsupported inputs', async () => {
  const types = await read('src/types/calculator.ts');

  assert.match(types, /DoseUnit = 'ml' \| 'g'/);
  assert.match(types, /dosePerLiter/);
  assert.match(types, /dailyQuantity/);
  assert.doesNotMatch(types, /flockAgeDays/);
  assert.doesNotMatch(types, /AdministrationRoute/);
  assert.doesNotMatch(types, /primaryDailyRequirementMl/);
});

test('products own static brochure assets and product pages use real sharing', async () => {
  const productType = await read('src/types/product.ts');
  const products = await read('src/data/products.ts');
  const detail = await read('app/products/[slug].tsx');

  assert.match(productType, /brochureAsset/);
  assert.equal((products.match(/brochureAsset:/g) || []).length, 12);
  assert.match(detail, /shareProductBrochure/);
  assert.doesNotMatch(
    detail,
    /DRAP Approved|GMP Certified|registered under DRAP/,
  );
});

test('support flow creates a WhatsApp handoff without a fake submission receipt', async () => {
  const contact = await read('app/contact.tsx');
  const service = await read('src/services/contactService.ts');

  assert.match(contact, /openWhatsApp/);
  assert.doesNotMatch(service, /MLC-|received|setTimeout/);
});

test('catalog opens with a two column grid and compact search and filter actions', async () => {
  const products = await read('app/(tabs)/products.tsx');

  assert.match(products, /numColumns=\{2\}/);
  assert.match(products, /searchVisible/);
  assert.match(products, /filterModalVisible/);
  assert.doesNotMatch(products, /Find the right formulation/);
});

test('known incompatible Material icon names are removed from visible UI', async () => {
  const paths = [
    'src/data/calculatorRules.ts',
    'src/data/faqs.ts',
    'app/(tabs)/_layout.tsx',
  ];
  const source = (await Promise.all(paths.map(read))).join('\n');

  for (const invalid of [
    'pulmonology',
    'fluid_med',
    'shield_with_heart',
    'water_drop',
    'inventory_2',
    'medication_liquid',
  ]) {
    assert.doesNotMatch(source, new RegExp(`['"]${invalid}['"]`));
  }
});
