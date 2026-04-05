import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiZap, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { topics } from '../../data/lessons';
import { useTheme } from '../../contexts/ThemeContext';

const HomePage = () => {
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
          bg: 'bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50',
          text: 'text-pink-900',
          secondaryText: 'text-pink-700',
          cardBg: 'bg-white/70 backdrop-blur-sm',
          border: 'border-pink-200'
        };
      default:
        return {
          bg: 'bg-white',
          text: 'text-gray-900',
          secondaryText: 'text-gray-600',
          cardBg: 'bg-white',
          border: 'border-gray-200'
        };
    }
  };

  const themeClasses = getThemeClasses();

  const features = [
    {
      icon: <FiCode className="w-8 h-8" />,
      title: 'Interactive Code Editor',
      description: 'Write and test code in real-time with our built-in editor and live preview.'
    },
    {
      icon: <FiZap className="w-8 h-8" />,
      title: 'Instant Feedback',
      description: 'See results immediately as you learn with our interactive examples.'
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: 'Progressive Learning',
      description: 'Start from basics and advance to complex concepts at your own pace.'
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Community Driven',
      description: 'Join thousands of developers learning and growing together.'
    }
  ];

  return (
    <div className={`min-h-screen ${themeClasses.bg}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="animate-fade-in">
              <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${themeClasses.text}`}>
                Boost Your
                <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {' '}Coding Skills
                </span>
              </h1>
              <p className={`text-xl md:text-2xl mb-8 max-w-3xl mx-auto ${themeClasses.secondaryText}`}>
                Master web development with our interactive learning platform. 
                From HTML basics to advanced frameworks, we've got you covered.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <Link
                to="/learn"
                className="group bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center"
              >
                Start Learning
                <FiArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/learn"
                className={`px-8 py-4 rounded-lg font-semibold text-lg border-2 border-primary-600 ${themeClasses.text} hover:bg-primary-600 hover:text-white transition-all duration-300`}
              >
                Explore Topics
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce-slow opacity-20">
          <div className="text-6xl">🚀</div>
        </div>
        <div className="absolute top-40 right-10 animate-pulse-slow opacity-20">
          <div className="text-6xl">💡</div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-bounce-slow opacity-20">
          <div className="text-6xl">🎯</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${themeClasses.text}`}>
              Why Choose BrainBoost?
            </h2>
            <p className={`text-lg ${themeClasses.secondaryText} max-w-2xl mx-auto`}>
              Our platform is designed to make learning web development engaging, 
              effective, and accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl ${themeClasses.cardBg} ${themeClasses.border} border transition-all duration-300 hover:shadow-lg hover:scale-105 group`}
              >
                <div className="text-primary-600 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${themeClasses.text}`}>
                  {feature.title}
                </h3>
                <p className={themeClasses.secondaryText}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${themeClasses.text}`}>
              Popular Learning Topics
            </h2>
            <p className={`text-lg ${themeClasses.secondaryText} max-w-2xl mx-auto`}>
              Choose from our comprehensive curriculum covering all aspects of modern web development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topics.slice(0, 6).map((topic) => (
              <Link
                key={topic.id}
                to={`/learn/${topic.id}`}
                className={`group p-6 rounded-xl ${themeClasses.cardBg} ${themeClasses.border} border transition-all duration-300 hover:shadow-lg hover:scale-105`}
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{topic.icon}</div>
                  <div>
                    <h3 className={`text-xl font-semibold ${themeClasses.text} group-hover:text-primary-600 transition-colors`}>
                      {topic.title}
                    </h3>
                  </div>
                </div>
                <p className={`${themeClasses.secondaryText} mb-4`}>
                  {topic.description}
                </p>
                <div className={`inline-flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform`}>
                  Start Learning
                  <FiArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${themeClasses.cardBg} rounded-2xl p-12 text-center ${themeClasses.border} border`}>
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${themeClasses.text}`}>
              Ready to Start Your Journey?
            </h2>
            <p className={`text-lg ${themeClasses.secondaryText} mb-8 max-w-2xl mx-auto`}>
              Join thousands of developers who have accelerated their careers with BrainBoost. 
              Your coding journey starts here.
            </p>
            <Link
              to="/learn"
              className="inline-flex items-center bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              Get Started Now
              <FiArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;