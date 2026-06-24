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
  background: '#FAFBF7',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F7ED',

  primary: '#3E9C4A',
  primaryDark: '#2E7D38',
  primaryLight: '#E6F4E0',

  accent: '#FF9F1C',
  accentLight: '#FFEFD6',

  text: '#1F2A22',
  textMuted: '#6B7A6F',
  textOnPrimary: '#FFFFFF',

  border: '#E4EBE0',
  danger: '#E0563D',
  success: '#3E9C4A',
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
