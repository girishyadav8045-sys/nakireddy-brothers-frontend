import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes, DEFAULT_THEME } from '../theme/themes';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [currentThemeKey, setCurrentThemeKey] = useState(DEFAULT_THEME);

  useEffect(() => {
    const theme = themes[currentThemeKey];
    if (!theme) return;

    const root = document.documentElement;

    // Apply Colors
    root.style.setProperty('--primary', theme.colors.primary);
    root.style.setProperty('--secondary', theme.colors.secondary);
    root.style.setProperty('--accent', theme.colors.accent);
    root.style.setProperty('--background', theme.colors.background);
    root.style.setProperty('--card-bg', theme.colors.cardBg);
    root.style.setProperty('--text-primary', theme.colors.textPrimary);
    root.style.setProperty('--text-secondary', theme.colors.textSecondary);

    // Apply Styles (Radius & Shadows)
    root.style.setProperty('--radius', theme.styles.radius);
    root.style.setProperty('--shadow-soft', theme.styles.shadowSoft);
    root.style.setProperty('--shadow-medium', theme.styles.shadowMedium);
    
  }, [currentThemeKey]);

  return (
    <ThemeContext.Provider value={{ currentThemeKey, setCurrentThemeKey, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};
