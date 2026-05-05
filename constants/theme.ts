export const COLORS = {
  primary: '#ED1B3B',
  primaryDark: '#9E0B1F',

  background: '#FFFFFF',
  card: '#FDECEF',

  text: '#222222',
  textSecondary: '#8A8A8A',

  border: '#F6F6F6',

  white: '#FFFFFF',
  gray: '#8A8A8A',
  lightPink: '#FDECEF',
  darkRed: '#9E0B1F',
  lightGray: '#F6F6F6',
};

export const SIZES = {
  padding: 20,
  radius: 16,
};

// Це потрібно для стандартних Expo файлів:
// app/(tabs)/_layout.tsx та інших
export const Colors = {
  light: {
    text: '#222222',
    background: '#FFFFFF',
    tint: COLORS.primary,
    icon: '#8A8A8A',
    tabIconDefault: '#8A8A8A',
    tabIconSelected: COLORS.primary,
  },
  dark: {
    text: '#FFFFFF',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',
  },
};