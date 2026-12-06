import { TextStyle } from 'react-native';

export const fontFamilies = {
  displayMedium: 'GoogleSans_500Medium',
  displaySemibold: 'GoogleSans_600SemiBold',
  displayBold: 'GoogleSans_700Bold',
  regular: 'GoogleSans_400Regular',
  medium: 'GoogleSans_500Medium',
  semibold: 'GoogleSans_600SemiBold',
  bold: 'GoogleSans_700Bold',
  mono: 'GoogleSans_500Medium',
  monoBold: 'GoogleSans_700Bold',
} as const;

export const typography: Record<string, TextStyle> = {
  headlineXl: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -0.6,
  },
  headlineLg: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  headlineMd: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.25,
  },
  headlineSm: {
    fontFamily: fontFamilies.displaySemibold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.15,
  },
  bodyLg: {
    fontFamily: fontFamilies.medium,
    fontSize: 16,
    lineHeight: 25,
  },
  bodyMd: {
    fontFamily: fontFamilies.regular,
    fontSize: 15,
    lineHeight: 23,
  },
  bodySm: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  labelLg: {
    fontFamily: fontFamilies.displaySemibold,
    fontSize: 14,
    lineHeight: 20,
  },
  labelMd: {
    fontFamily: fontFamilies.semibold,
    fontSize: 14,
    lineHeight: 19,
  },
  labelSm: {
    fontFamily: fontFamilies.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  monoLg: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  monoMd: {
    fontFamily: fontFamilies.displaySemibold,
    fontSize: 16,
    lineHeight: 22,
  },
  monoSm: {
    fontFamily: fontFamilies.displayMedium,
    fontSize: 13,
    lineHeight: 18,
  },
};
