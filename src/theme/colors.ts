export type ColorPalette = {
  background: string;
  surface: string;
  surfaceMuted: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  accentLight: string;
  text: string;
  textMuted: string;
  textOnPrimary: string;
  border: string;
  danger: string;
  success: string;
};

export const lightColors: ColorPalette = {
  background: '#F7FAF7',
  surface: '#FFFFFF',
  surfaceMuted: '#F2F8F3',

  primary: '#1A9E55',
  primaryDark: '#0D7A3E',
  primaryLight: '#E0F7EB',

  accent: '#F07A1C',
  accentLight: '#FEF0E3',

  text: '#121D14',
  textMuted: '#718272',
  textOnPrimary: '#FFFFFF',

  border: '#E5EDE8',
  danger: '#DC4A35',
  success: '#1A9E55',
};

export const darkColors: ColorPalette = {
  background: '#10150F',
  surface: '#1B231A',
  surfaceMuted: '#222C20',

  primary: '#4CAF54',
  primaryDark: '#3E9C4A',
  primaryLight: '#26331F',

  accent: '#FFB74D',
  accentLight: '#3A2E1A',

  text: '#EDF5EA',
  textMuted: '#9FB39A',
  textOnPrimary: '#FFFFFF',

  border: '#2C3729',
  danger: '#FF6B52',
  success: '#4CAF54',
};

// Default export kept for any non-theme-aware usage; prefer useTheme() in components.
export const colors = lightColors;
