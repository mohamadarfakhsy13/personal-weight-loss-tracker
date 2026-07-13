/**
 * Theme System
 * Comprehensive theming with dark/light mode support
 * 
 * Senior Pattern: Design System Foundation
 * - Consistent spacing, typography, colors
 * - Easy theme switching
 * - Accessibility considerations
 */

/**
 * Color Palettes
 */
export const palette = {
  // Brand colors
  primary: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',  // Main primary
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },
  
  // Accent colors
  accent: {
    50: '#FFF3E0',
    100: '#FFE0B2',
    200: '#FFCC80',
    300: '#FFB74D',
    400: '#FFA726',
    500: '#FF9800',  // Main accent
    600: '#FB8C00',
    700: '#F57C00',
    800: '#EF6C00',
    900: '#E65100',
  },
  
  // Semantic colors
  success: '#4CAF50',
  warning: '#FFC107',
  danger: '#F44336',
  info: '#2196F3',
  
  // Grayscale
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  
  // Pure colors
  white: '#FFFFFF',
  black: '#000000',
};

/**
 * Typography Scale
 */
export const typography = {
  // Font families (customize for your fonts)
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  
  // Font sizes
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  
  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

/**
 * Spacing Scale (based on 4px grid)
 */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
};

/**
 * Border Radius
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

/**
 * Shadows
 */
export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
  },
};

/**
 * Dark Theme
 */
export const darkTheme = {
  name: 'dark',
  isDark: true,
  colors: {
    // Base colors
    primary: palette.primary[500],
    primaryLight: palette.primary[300],
    primaryDark: palette.primary[700],
    accent: palette.accent[500],
    
    // Background colors
    background: '#121212',
    surface: '#1E1E1E',
    card: '#2A2A2A',
    elevated: '#333333',
    
    // Text colors
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textMuted: '#808080',
    textInverse: '#121212',
    
    // Border colors
    border: '#3A3A3A',
    borderLight: '#2A2A2A',
    
    // Semantic colors
    success: palette.success,
    warning: palette.warning,
    danger: palette.danger,
    info: palette.info,
    
    // Component-specific
    tabBarActive: palette.primary[500],
    tabBarInactive: '#808080',
    inputBackground: '#2A2A2A',
    placeholder: '#666666',
  },
};

/**
 * Light Theme
 */
export const lightTheme = {
  name: 'light',
  isDark: false,
  colors: {
    // Base colors
    primary: palette.primary[600],
    primaryLight: palette.primary[400],
    primaryDark: palette.primary[800],
    accent: palette.accent[600],
    
    // Background colors
    background: '#F5F5F5',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    elevated: '#FFFFFF',
    
    // Text colors
    text: '#212121',
    textSecondary: '#757575',
    textMuted: '#9E9E9E',
    textInverse: '#FFFFFF',
    
    // Border colors
    border: '#E0E0E0',
    borderLight: '#EEEEEE',
    
    // Semantic colors
    success: palette.success,
    warning: '#F57C00',
    danger: palette.danger,
    info: palette.info,
    
    // Component-specific
    tabBarActive: palette.primary[600],
    tabBarInactive: '#9E9E9E',
    inputBackground: '#F5F5F5',
    placeholder: '#9E9E9E',
  },
};

/**
 * Default theme (dark)
 */
export const defaultTheme = darkTheme;

/**
 * Get theme by name
 * @param {string} themeName - 'dark' | 'light'
 * @returns {Object} Theme object
 */
export const getTheme = (themeName) => {
  switch (themeName) {
    case 'light':
      return lightTheme;
    case 'dark':
    default:
      return darkTheme;
  }
};

export default {
  palette,
  typography,
  spacing,
  borderRadius,
  shadows,
  darkTheme,
  lightTheme,
  defaultTheme,
  getTheme,
};
