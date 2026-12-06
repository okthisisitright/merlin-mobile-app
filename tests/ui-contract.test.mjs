import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('primary navigation replaces Updates with About Us and highlights Calculator', async () => {
  const tabs = await read('app/(tabs)/_layout.tsx');
  const rootLayout = await read('app/_layout.tsx');

  assert.match(tabs, /name="about-us"/);
  assert.doesNotMatch(tabs, /name="updates"/);
  assert.doesNotMatch(rootLayout, /updates\/\[id\]/);
  assert.match(tabs, /SculptedTabBar/);
});

test('About Us presents leadership in the requested order', async () => {
  const team = await read('src/data/team.ts');
  const hassaan = team.indexOf("name: 'Hassaan Khan'");
  const asif = team.indexOf("name: 'Dr. Asif Waseem'");
  const ashar = team.indexOf("name: 'Dr. Ashar Raza Khan'");

  assert.ok(hassaan >= 0, 'Hassaan Khan must be present');
  assert.ok(
    hassaan < asif && asif < ashar,
    'leadership order must be Hassaan, Asif, Ashar',
  );
});

test('Expo configuration uses the SDK plugin schema and includes web runtimes', async () => {
  const appConfig = JSON.parse(await read('app.json'));
  const packageJson = JSON.parse(await read('package.json'));

  assert.equal('splash' in appConfig.expo, false);
  assert.ok(
    appConfig.expo.plugins.some(
      (plugin) => Array.isArray(plugin) && plugin[0] === 'expo-splash-screen',
    ),
  );
  assert.ok(packageJson.dependencies['react-native-web']);
  assert.ok(packageJson.dependencies['react-dom']);
});

test('brand theme uses the botanical calculator palette and actual Google Sans fonts', async () => {
  const colors = await read('src/theme/colors.ts');
  const typography = await read('src/theme/typography.ts');

  assert.match(colors, /background:\s*'#F2F6EE'/);
  assert.match(colors, /primary:\s*'#162818'/);
  assert.match(colors, /accent:\s*'#94C93D'/);
  assert.doesNotMatch(colors, /#2457E6/);
  assert.match(typography, /GoogleSans_400Regular/);
  assert.match(typography, /GoogleSans_700Bold/);
  assert.doesNotMatch(typography, /Outfit|PlusJakartaSans/);
  assert.doesNotMatch(typography, /Inter|Poppins|SpaceGrotesk/i);
});

test('visible UI avoids microtext, uppercase metadata, and decorative dash copy', async () => {
  const paths = [
    'app/index.tsx',
    'app/(tabs)/_layout.tsx',
    'app/(tabs)/home.tsx',
    'app/(tabs)/products.tsx',
    'app/(tabs)/about-us.tsx',
    'src/components/common/AppHeader.tsx',
    'src/components/common/CategoryChip.tsx',
    'src/components/common/FormField.tsx',
    'src/components/product/ProductCard.tsx',
    'src/components/product/ProductMiniCard.tsx',
  ];

  for (const path of paths) {
    const source = await read(path);
    assert.doesNotMatch(
      source,
      /fontSize:\s*(?:[0-9]|1[0-2])\b/,
      `${path} contains microtext`,
    );
    assert.doesNotMatch(
      source,
      /textTransform:\s*['"]uppercase['"]/,
      `${path} forces uppercase text`,
    );
    assert.doesNotMatch(
      source,
      /[—–]/,
      `${path} contains a decorative dash character`,
    );
  }
});

test('home and splash avoid hero copy, badges, and fake system copy', async () => {
  const home = await read('app/(tabs)/home.tsx');
  const splash = await read('app/index.tsx');

  assert.doesNotMatch(home, /heroBadge|actionCard|guideCard/);
  assert.match(home, /calculatorFeatureCard/);
  assert.match(home, /Product catalog/);
  assert.match(home, /Featured products/);
  assert.doesNotMatch(home, /heroTitle|heroCopy/);
  assert.match(splash, /backgroundColor:\s*'#FFFFFF'/);
  assert.doesNotMatch(splash, /outerRing|logoPod|statusPip/);
  assert.doesNotMatch(
    splash,
    /INITIALIZING|CALIBRATING|FORMULARY ENGINE|DOSAGE MATRICES/,
  );
  assert.doesNotMatch(splash, /tagline|<Text/);
});

test('header, about, products, and morphing slider dock satisfy updated UI contracts', async () => {
  const header = await read('src/components/common/AppHeader.tsx');
  const about = await read('app/(tabs)/about-us.tsx');
  const team = await read('src/data/team.ts');
  const products = await read('app/(tabs)/products.tsx');
  const tabs = await read('app/(tabs)/_layout.tsx');
  assert.match(tabs, /SculptedTabBar/);

  assert.match(header, /CONTACT US/);
  assert.doesNotMatch(header, /Vet Desk|liveDot/);
  assert.match(about, /aspectRatio:\s*1/);
  assert.doesNotMatch(about, /03 directors|indexBadge/);
  assert.doesNotMatch(
    team,
    /Operations & Strategy|Formulation Scientist|Field Support & Clinical Care/,
  );
  assert.match(products, /removeClippedSubviews=\{false\}/);
  assert.match(products, /initialNumToRender=\{products\.length\}/);
  const dock = await read('src/components/navigation/SculptedTabBar.tsx');
  assert.doesNotMatch(dock, /PanResponder|morphBulge|barPulse/);
  assert.match(dock, /accessibilityRole=["']tab["']/);
  assert.match(dock, /triggerSelection/);
});
