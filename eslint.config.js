const expoConfig = require('eslint-config-expo/flat');

module.exports = [
  ...expoConfig,
  {
    ignores: [
      '.agents/**',
      '.taste-skill/**',
      '.expo/**',
      '.expo-export-check-*/**',
      'assets/stitch_merlin_life_care_app/**',
    ],
  },
];
