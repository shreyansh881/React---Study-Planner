import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const THEME_COLORS = {
  purple: { primary: '#7c3aed', secondary: '#a78bfa' },
  blue: { primary: '#3b82f6', secondary: '#60a5fa' },
  green: { primary: '#10b981', secondary: '#6ee7b7' },
  pink: { primary: '#ec4899', secondary: '#f472b6' },
  orange: { primary: '#f97316', secondary: '#fb923c' },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'purple';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.style.setProperty('--primary', THEME_COLORS[theme].primary);
    document.documentElement.style.setProperty('--primary-light', THEME_COLORS[theme].secondary);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors: THEME_COLORS }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
