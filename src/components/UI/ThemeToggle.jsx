import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { FiSun, FiMoon, FiHeart } from 'react-icons/fi';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <FiSun className="w-5 h-5" />;
      case 'dark':
        return <FiMoon className="w-5 h-5" />;
      case 'pastel':
        return <FiHeart className="w-5 h-5" />;
      default:
        return <FiSun className="w-5 h-5" />;
    }
  };

  const getThemeColors = () => {
    switch (theme) {
      case 'light':
        return 'bg-white text-gray-800 hover:bg-gray-50 border-gray-200';
      case 'dark':
        return 'bg-gray-800 text-white hover:bg-gray-700 border-gray-600';
      case 'pastel':
        return 'bg-pink-50 text-pink-800 hover:bg-pink-100 border-pink-200';
      default:
        return 'bg-white text-gray-800 hover:bg-gray-50 border-gray-200';
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
        p-2 rounded-lg border-2 transition-all duration-300 transform hover:scale-105
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        ${getThemeColors()}
      `}
      title={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'pastel' : 'light'} theme`}
    >
      {getThemeIcon()}
    </button>
  );
};

export default ThemeToggle;