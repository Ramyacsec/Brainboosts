import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';
import { useTheme } from '../../contexts/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return 'bg-gray-900 text-gray-300 border-gray-700';
      case 'pastel':
        return 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const getLinkClasses = () => {
    switch (theme) {
      case 'dark':
        return 'text-gray-400 hover:text-white';
      case 'pastel':
        return 'text-pink-600 hover:text-pink-800';
      default:
        return 'text-gray-500 hover:text-gray-700';
    }
  };

  return (
    <footer className={`border-t ${getThemeClasses()}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-2">🧠</div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                BrainBoost
              </span>
            </div>
            <p className="text-sm max-w-md">
              Empowering developers worldwide with comprehensive, interactive learning resources. 
              Master web development from HTML basics to advanced frameworks.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${getLinkClasses()} hover:scale-110 transition-transform`}
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${getLinkClasses()} hover:scale-110 transition-transform`}
              >
                <FiTwitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${getLinkClasses()} hover:scale-110 transition-transform`}
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@brainboost.dev"
                className={`${getLinkClasses()} hover:scale-110 transition-transform`}
              >
                <FiMail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Getting Started
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Community
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className={`${getLinkClasses()} transition-colors`}>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm">
            © 2024 BrainBoost. Made with ❤️ for developers worldwide.
          </div>
          <div className="text-sm mt-2 sm:mt-0">
            Version 1.0.0 • Built with React & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;