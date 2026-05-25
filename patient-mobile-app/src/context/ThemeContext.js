import React, { createContext, useContext, useState } from 'react';

const lightTheme = {
  darkMode: false,
  colors: {
    background: '#F0F9FF',
    card: '#FFFFFF',
    text: '#0C1A2E',
    subText: '#64748B',
    border: '#E0F2FE',
    primary: '#0EA5E9',
    primaryLight: '#E0F2FE',
    onPrimary: '#FFFFFF',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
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
    primary: '#38BDF8',
    primaryLight: '#0C4A6E',
    onPrimary: '#0F172A',
    success: '#34D399',
    danger: '#F87171',
    warning: '#FBBF24',
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () => {
    setTheme(prev => (prev.darkMode ? lightTheme : darkTheme));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
