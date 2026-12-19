import { MD3LightTheme } from 'react-native-paper';

export const appColors = {
  background: '#F5F3EE',
  text: '#1E1D1A',
  primaryButton: '#23221F',
  onPrimary: '#FFFFFF',
  card: '#FAF9F6',
  cardLow: '#EFECE4',
  cardContainer: '#E8E4DA',
  border: '#DCD7CD',
  borderVariant: '#E8E4DC',
  high: '#B84A39',
  medium: '#A66E14',
  low: '#476B4B',
  muted: '#6B6760',
  error: '#B84A39',
  warning: '#A66E14',
  success: '#476B4B',
  scrim: '#1E1D1A',
} as const;

export const appSpacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 12,
  gutterLg: 16,
  gutterXl: 24,
  section: 32,
} as const;

export const appRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const appTypography = {
  headlineLg: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  headlineMd: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  titleMd: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.1,
  },
  bodyMd: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySm: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  labelLg: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  labelMd: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
  labelSm: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.1,
  },
  handwrittenMd: {
    fontFamily: 'Caveat_500Medium',
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: 0,
  },
} as const;

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: appColors.primaryButton,
    onPrimary: appColors.onPrimary,
    background: appColors.background,
    surface: appColors.card,
    surfaceVariant: appColors.cardLow,
    outline: appColors.border,
    outlineVariant: appColors.borderVariant,
    onSurface: appColors.text,
    onSurfaceVariant: appColors.muted,
    error: appColors.error,
  },
  roundness: 12,
};
