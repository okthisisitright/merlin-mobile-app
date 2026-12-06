import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import path from 'node:path';

const read = (rel) => fs.readFile(path.resolve(process.cwd(), rel), 'utf8');

test('all 12 products define valid brochure PDF assets on disk', async () => {
  const productsCode = await read('src/data/products.ts');
  const typeCode = await read('src/types/product.ts');

  assert.match(typeCode, /brochureAsset:\s*number/);
  assert.match(typeCode, /brochureFileName\?:\s*string/);

  const brochureAssetMatches =
    productsCode.match(/brochureAsset:\s*require\(/g) || [];
  assert.equal(
    brochureAssetMatches.length,
    12,
    'All 12 products must define brochureAsset',
  );

  const pdfDir = path.resolve(process.cwd(), 'assets/products/pdf');
  const files = await fs.readdir(pdfDir);
  const pdfFiles = files.filter((f) => f.toLowerCase().endsWith('.pdf'));
  assert.equal(pdfFiles.length, 12, 'Must have 12 product brochure PDFs');
});

test('external brochure viewer service and ActionSheet integration contracts are satisfied', async () => {
  const serviceCode = await read('src/services/brochureService.ts');
  const layoutCode = await read('app/_layout.tsx');
  const detailCode = await read('app/products/[slug].tsx');

  // Verify custom in-app brochure screen is removed
  await assert.rejects(
    fs.access(path.resolve(process.cwd(), 'app/products/brochure.tsx')),
    'Custom in-app brochure screen should be removed',
  );
  assert.doesNotMatch(layoutCode, /name="products\/brochure"/);

  // Verify brochureService handles spaces in asset URIs, resolves content:// URIs, and launches Android VIEW intent
  assert.match(serviceCode, /export async function openProductBrochure/);
  assert.match(serviceCode, /export async function shareProductBrochure/);
  assert.match(serviceCode, /replace\(\/ \/g,\s*'%20'\)/);
  assert.match(serviceCode, /getContentUriAsync/);
  assert.match(serviceCode, /IntentLauncher\.startActivityAsync/);
  assert.match(serviceCode, /android\.intent\.action\.VIEW/);
  assert.match(serviceCode, /application\/pdf/);

  // Verify product detail screen opens ActionSheet with Open in PDF Viewer and Share options
  assert.match(detailCode, /ActionSheet/);
  assert.match(detailCode, /openProductBrochure/);
  assert.match(detailCode, /shareProductBrochure/);
  assert.match(detailCode, /Open in PDF Viewer/);
  assert.match(detailCode, /Share or Send PDF/);
});
