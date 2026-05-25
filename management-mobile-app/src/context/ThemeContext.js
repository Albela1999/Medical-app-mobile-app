import React, { createContext, useContext, useState } from 'react';

const lightTheme = {
  darkMode: false,
  colors: {
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#0F172A',
    subText: '#64748B',
    border: '#E2E8F0',
    primary: '#6366F1',
    primaryLight: '#EEF2FF',
    onPrimary: '#FFFFFF',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#0EA5E9',
  },
};

const darkTheme = {
  darkMode: true,
  colors: {
    background: '#0F172A',
    card: '#1E293B',
    text: '#F8FAFC',
    subText: '#94A3B8',
    border: '#334155',
    primary: '#818CF8',
    primaryLight: '#1E1B4B',
    onPrimary: '#0F172A',
    success: '#34D399',
    danger: '#F87171',
    warning: '#FBBF24',
    info: '#38BDF8',
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);
  const toggleTheme = () => {
    setTheme((prev) => (prev.darkMode ? lightTheme : darkTheme));
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
