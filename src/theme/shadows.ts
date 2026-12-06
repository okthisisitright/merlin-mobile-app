import { Platform, ViewStyle } from 'react-native';

const platformShadow = (
  web: ViewStyle,
  native: ViewStyle
): ViewStyle => Platform.select({ web, default: native }) as ViewStyle;

export const shadows: Record<string, ViewStyle> = {
  none: {
    ...platformShadow({ boxShadow: 'none' }, { shadowOpacity: 0, elevation: 0 }),
  },
  card: {
    ...platformShadow(
      { boxShadow: '0 4px 16px rgba(19, 32, 20, 0.05)' },
      {
        shadowColor: '#132014',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 16,
        elevation: 2,
      }
    ),
  },
  elevated: {
    ...platformShadow(
      { boxShadow: '0 10px 28px rgba(19, 32, 20, 0.09)' },
      {
        shadowColor: '#132014',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.09,
        shadowRadius: 24,
        elevation: 5,
      }
    ),
  },
  floating: {
    ...platformShadow(
      { boxShadow: '0 14px 34px rgba(19, 32, 20, 0.18)' },
      {
        shadowColor: '#132014',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.18,
        shadowRadius: 28,
        elevation: 10,
      }
    ),
  },
};
