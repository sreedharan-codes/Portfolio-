import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { COLOR_THEMES, THEME_STORAGE_KEY } from '../data/themes';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeIndex, setThemeIndex] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      const parsed = saved !== null ? parseInt(saved, 10) : 0;
      return Number.isFinite(parsed) && parsed >= 0 && parsed < COLOR_THEMES.length
        ? parsed
        : 0;
    } catch {
      return 0;
    }
  });

  const currentTheme = COLOR_THEMES[themeIndex];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg', currentTheme.bg);
    root.style.setProperty('--fg', currentTheme.fg);
    root.style.setProperty('--pill-bg', currentTheme.fg);
    root.style.setProperty('--pill-text', currentTheme.pillText);
    document.body.style.backgroundColor = currentTheme.bg;
    document.body.style.color = currentTheme.fg;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, String(themeIndex));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [currentTheme, themeIndex]);

  const cycleTheme = useCallback(() => {
    setThemeIndex((prev) => (prev + 1) % COLOR_THEMES.length);
  }, []);

  return (
    <ThemeContext.Provider value={{ currentTheme, themeIndex, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
