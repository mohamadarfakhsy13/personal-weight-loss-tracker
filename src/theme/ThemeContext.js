/**
 * Theme Context
 * Provides theme switching capability throughout the app
 */

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, getTheme } from './index';
import { StorageService } from '../services';

const ThemeContext = createContext(null);

const THEME_STORAGE_KEY = 'theme_preference';

/**
 * Theme preference options
 */
export const THEME_OPTIONS = {
  SYSTEM: 'system',
  DARK: 'dark',
  LIGHT: 'light',
};

/**
 * Theme Provider Component
 */
export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePreference] = useState(THEME_OPTIONS.SYSTEM);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved theme preference
  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const saved = await StorageService.get(THEME_STORAGE_KEY);
        if (saved && Object.values(THEME_OPTIONS).includes(saved)) {
          setThemePreference(saved);
        }
      } catch (error) {
        console.error('[ThemeContext] Error loading theme:', error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadThemePreference();
  }, []);

  // Determine active theme based on preference
  const activeTheme = useMemo(() => {
    if (themePreference === THEME_OPTIONS.SYSTEM) {
      return systemColorScheme === 'light' ? lightTheme : darkTheme;
    }
    return getTheme(themePreference);
  }, [themePreference, systemColorScheme]);

  // Change theme preference
  const setTheme = useCallback(async (newPreference) => {
    if (!Object.values(THEME_OPTIONS).includes(newPreference)) {
      console.warn('[ThemeContext] Invalid theme preference:', newPreference);
      return;
    }
    
    setThemePreference(newPreference);
    await StorageService.set(THEME_STORAGE_KEY, newPreference);
  }, []);

  // Toggle between dark and light
  const toggleTheme = useCallback(() => {
    const newTheme = activeTheme.isDark ? THEME_OPTIONS.LIGHT : THEME_OPTIONS.DARK;
    setTheme(newTheme);
  }, [activeTheme.isDark, setTheme]);

  // Memoized context value
  const contextValue = useMemo(() => ({
    theme: activeTheme,
    colors: activeTheme.colors,
    isDark: activeTheme.isDark,
    themePreference,
    setTheme,
    toggleTheme,
    isLoaded,
  }), [activeTheme, themePreference, setTheme, toggleTheme, isLoaded]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook to access theme context
 * @returns {Object} Theme context value
 */
export function useTheme() {
  if (typeof useContext !== 'function') {
    console.error('[useTheme] useContext is not a function', typeof useContext);
    throw new Error('useContext is not available');
  }
  
  const context = useContext(ThemeContext);
  
  if (context === null || context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
}

/**
 * Hook to get just the colors
 * @returns {Object} Theme colors
 */
export const useColors = () => {
  const { colors } = useTheme();
  return colors;
};

/**
 * Hook to check if dark mode is active
 * @returns {boolean} Is dark mode
 */
export const useIsDark = () => {
  const { isDark } = useTheme();
  return isDark;
};

export default ThemeProvider;
