import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function useTheme() {
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const storedTheme = localStorage.getItem('themeMode');
      return storedTheme || 'dark'; // Default to dark theme
    } catch (error) {
      console.error("Failed to read theme from localStorage:", error);
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('themeMode', themeMode);
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(themeMode);
    } catch (error) {
      console.error("Failed to save theme to localStorage:", error);
    }
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode((prevMode) => (prevMode === 'dark' ? 'light' : 'dark'));
  };

  return { themeMode, toggleTheme };
}

export function ThemeProvider({ children }) {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}