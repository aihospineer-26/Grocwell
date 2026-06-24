import { colors } from './colors';

export const typography = {
  heading: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: colors.text,
  },
  subheading: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.text,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.text,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    color: colors.textMuted,
  },
  price: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: colors.text,
  },
};
