import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('brainboost-theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    localStorage.setItem('brainboost-theme', theme);
    
    // Update document class for theme switching
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'pastel');
    root.classList.add(theme);
    
    // Update CSS variables based on theme
    const themes = {
      light: {
        '--bg-primary': '#ffffff',
        '--bg-secondary': '#f8fafc',
        '--text-primary': '#1e293b',
        '--text-secondary': '#64748b',
        '--border-color': '#e2e8f0',
        '--accent-color': '#0ea5e9',
      },
      dark: {
        '--bg-primary': '#0f172a',
        '--bg-secondary': '#1e293b',
        '--text-primary': '#f8fafc',
        '--text-secondary': '#cbd5e1',
        '--border-color': '#334155',
        '--accent-color': '#38bdf8',
      },
      pastel: {
        '--bg-primary': '#fef7ff',
        '--bg-secondary': '#f0f9ff',
        '--text-primary': '#7c2d12',
        '--text-secondary': '#9a3412',
        '--border-color': '#fed7aa',
        '--accent-color': '#f97316',
      },
    };

    const currentTheme = themes[theme];
    Object.entries(currentTheme).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }, [theme]);

  const toggleTheme = () => {
    const themes = ['light', 'dark', 'pastel'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};