import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { topics } from '../../data/lessons';
import { useTheme } from '../../contexts/ThemeContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { theme } = useTheme();

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return 'bg-gray-900 text-white border-gray-700';
      case 'pastel':
        return 'bg-gradient-to-b from-pink-50 to-purple-50 text-pink-900 border-pink-200';
      default:
        return 'bg-white text-gray-900 border-gray-200';
    }
  };

  const getActiveClasses = (topicId) => {
    const isActive = location.pathname.includes(topicId);
    
    switch (theme) {
      case 'dark':
        return isActive
          ? 'bg-primary-600 text-white'
          : 'text-gray-300 hover:bg-gray-800 hover:text-white';
      case 'pastel':
        return isActive
          ? 'bg-pink-200 text-pink-900'
          : 'text-pink-700 hover:bg-pink-100';
      default:
        return isActive
          ? 'bg-primary-100 text-primary-900 border-r-4 border-primary-500'
          : 'text-gray-700 hover:bg-gray-100';
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          ${getThemeClasses()} border-r
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold">Learning Topics</h2>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              ✕
            </button>
          </div>

          {/* Topics List */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {topics.map((topic) => (
              <Link
                key={topic.id}
                to={`/learn/${topic.id}`}
                onClick={onClose}
                className={`
                  flex items-center p-4 rounded-lg transition-all duration-200 group
                  ${getActiveClasses(topic.id)}
                `}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{topic.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium">{topic.title}</div>
                    <div className="text-sm opacity-75 mt-1">
                      {topic.description}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center">
              <div className="mb-2">🎯 Master the fundamentals</div>
              <div>📚 {topics.length} Topics Available</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;