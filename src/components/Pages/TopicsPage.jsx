import React from 'react';
import { Link } from 'react-router-dom';
import { topics } from '../../data/lessons';
import { useTheme } from '../../contexts/ThemeContext';
import { FiArrowRight, FiBook } from 'react-icons/fi';

const TopicsPage = () => {
  const { theme } = useTheme();

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          bg: 'bg-gray-900',
          text: 'text-white',
          secondaryText: 'text-gray-300',
          cardBg: 'bg-gray-800',
          border: 'border-gray-700'
        };
      case 'pastel':
        return {
          bg: 'bg-gradient-to-br from-pink-50 to-purple-50',
          text: 'text-pink-900',
          secondaryText: 'text-pink-700',
          cardBg: 'bg-white/70 backdrop-blur-sm',
          border: 'border-pink-200'
        };
      default:
        return {
          bg: 'bg-gray-50',
          text: 'text-gray-900',
          secondaryText: 'text-gray-600',
          cardBg: 'bg-white',
          border: 'border-gray-200'
        };
    }
  };

  const themeClasses = getThemeClasses();

  return (
    <div className={`min-h-screen ${themeClasses.bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${themeClasses.text}`}>
            Choose Your Learning Path
          </h1>
          <p className={`text-xl ${themeClasses.secondaryText} max-w-3xl mx-auto`}>
            Select a topic to start your journey. Each topic includes comprehensive lessons, 
            interactive code examples, and hands-on practice opportunities.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <Link
              key={topic.id}
              to={`/learn/${topic.id}`}
              className={`group block p-8 rounded-xl ${themeClasses.cardBg} ${themeClasses.border} border transition-all duration-300 hover:shadow-lg hover:scale-105`}
            >
              <div className="text-center">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">
                  {topic.icon}
                </div>
                <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text} group-hover:text-primary-600 transition-colors`}>
                  {topic.title}
                </h2>
                <p className={`${themeClasses.secondaryText} mb-6`}>
                  {topic.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className={`flex items-center ${themeClasses.secondaryText}`}>
                    <FiBook className="w-4 h-4 mr-2" />
                    <span>{topic.lessons.length} lesson{topic.lessons.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
                    Start Learning
                    <FiArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className={`mt-16 text-center p-8 rounded-xl ${themeClasses.cardBg} ${themeClasses.border} border`}>
          <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text}`}>
            Not sure where to start?
          </h2>
          <p className={`${themeClasses.secondaryText} mb-6`}>
            We recommend starting with HTML if you're completely new to web development, 
            or jump into any topic that interests you most!
          </p>
          <Link
            to="/learn/html"
            className="inline-flex items-center bg-gradient-to-r from-primary-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Start with HTML Basics
            <FiArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopicsPage;