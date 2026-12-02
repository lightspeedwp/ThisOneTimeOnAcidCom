/**
 * T035: useTheme Hook
 *
 * Custom React hook for managing theme preference.
 * Persists to localStorage with key: toa_theme
 * Values: 'light' | 'dark' | 'system' (default)
 *
 * User Story: US3 - Chapter Navigation & Reading Progress
 */

import { useState, useEffect, useCallback } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = 'toa_theme';

/**
 * Hook for managing theme preference with localStorage persistence.
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>('system');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) as ThemeMode | null;
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        setTheme(stored);
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Persist theme to localStorage whenever it changes
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(THEME_KEY, theme);
      applyTheme(theme);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  }, [theme, isLoaded]);

  /**
   * Set theme to light mode.
   */
  const setLightTheme = useCallback(() => {
    setTheme('light');
  }, []);

  /**
   * Set theme to dark mode.
   */
  const setDarkTheme = useCallback(() => {
    setTheme('dark');
  }, []);

  /**
   * Set theme to system preference.
   */
  const setSystemTheme = useCallback(() => {
    setTheme('system');
  }, []);

  /**
   * Toggle between light and dark themes.
   */
  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      if (current === 'light') return 'dark';
      if (current === 'dark') return 'light';
      // If system, switch to opposite of current preference
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return isDark ? 'light' : 'dark';
    });
  }, []);

  /**
   * Get the effective theme (resolving 'system' to actual mode).
   */
  const getEffectiveTheme = useCallback((): 'light' | 'dark' => {
    if (theme !== 'system') {
      return theme;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }, [theme]);

  return {
    theme,
    isLoaded,
    setLightTheme,
    setDarkTheme,
    setSystemTheme,
    toggleTheme,
    getEffectiveTheme,
    isDark: getEffectiveTheme() === 'dark',
  };
}

/**
 * Apply theme to the document.
 * Sets data-theme attribute and CSS class.
 */
function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  const effective = theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;

  root.setAttribute('data-theme', effective);
  root.classList.toggle('dark', effective === 'dark');
  root.classList.toggle('light', effective === 'light');
}
