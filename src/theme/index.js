import { Platform } from 'react-native';

export const COLORS = {
  background: '#F8F6F2',
  surface: '#FFFFFF',
  surfaceAlt: '#F1EDE6',
  textPrimary: '#202124',
  textSecondary: '#777777',
  textMuted: '#9E9E9E',
  accent: '#F06445',
  accentSoft: '#FDECE8',
  lavender: '#8E7CC3',
  lavenderSoft: '#F0EDF8',
  sage: '#6B9080',
  sageSoft: '#EAF2EE',
  success: '#2E7D5B',
  successSoft: '#E7F4EE',
  error: '#D94343',
  errorSoft: '#FBEAEA',
  warning: '#E09F3E',
  warningSoft: '#FDF5E6',
  border: '#EAE6DF',
  overlay: 'rgba(32, 33, 36, 0.45)',
  white: '#FFFFFF',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
};

export const TYPOGRAPHY = {
  hero: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: COLORS.textPrimary,
    lineHeight: 36,
  },
  h1: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: COLORS.textPrimary,
    lineHeight: 30,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.2,
    color: COLORS.textPrimary,
    lineHeight: 26,
  },
  h3: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
    lineHeight: 23,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400',
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: COLORS.textSecondary,
  },
};

export const SHADOWS = {
  card: Platform.select({
    ios: {
      shadowColor: '#202124',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 14,
    },
    android: {
      elevation: 3,
    },
    default: {
      shadowColor: '#202124',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
    },
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#202124',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 20,
    },
    android: {
      elevation: 6,
    },
    default: {
      shadowColor: '#202124',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
    },
  }),
};
