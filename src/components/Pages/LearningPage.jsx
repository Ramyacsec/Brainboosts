import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTopic, getLesson } from '../../data/lessons';
import CodeEditor from '../UI/CodeEditor';
import PreviewPane from '../UI/PreviewPane';
import { useTheme } from '../../contexts/ThemeContext';
import { FiChevronLeft, FiChevronRight, FiBook, FiCode } from 'react-icons/fi';

const LearningPage = () => {
  const { topicId, lessonId } = useParams();
  const { theme } = useTheme();
  const [currentCode, setCurrentCode] = useState('');
  const [activeTab, setActiveTab] = useState('lesson');

  const topic = getTopic(topicId);
  const lesson = lessonId ? getLesson(topicId, lessonId) : topic?.lessons[0];

  useEffect(() => {
    if (lesson) {
      setCurrentCode(lesson.code);
    }
  }, [lesson]);

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark':
        return {
          bg: 'bg-gray-900',
          text: 'text-white',
          secondaryText: 'text-gray-300',
          cardBg: 'bg-gray-800',
          border: 'border-gray-700',
          activeBg: 'bg-gray-700',
          hoverBg: 'hover:bg-gray-700'
        };
      case 'pastel':
        return {
          bg: 'bg-gradient-to-br from-pink-50 to-purple-50',
          text: 'text-pink-900',
          secondaryText: 'text-pink-700',
          cardBg: 'bg-white/70 backdrop-blur-sm',
          border: 'border-pink-200',
          activeBg: 'bg-pink-100',
          hoverBg: 'hover:bg-pink-50'
        };
      default:
        return {
          bg: 'bg-gray-50',
          text: 'text-gray-900',
          secondaryText: 'text-gray-600',
          cardBg: 'bg-white',
          border: 'border-gray-200',
          activeBg: 'bg-gray-100',
          hoverBg: 'hover:bg-gray-50'
        };
    }
  };

  const themeClasses = getThemeClasses();

  if (!topic) {
    return (
      <div className={`min-h-screen ${themeClasses.bg} flex items-center justify-center`}>
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h1 className={`text-2xl font-bold mb-2 ${themeClasses.text}`}>
            Topic Not Found
          </h1>
          <p className={themeClasses.secondaryText}>
            The topic you're looking for doesn't exist.
          </p>
          <Link
            to="/learn"
            className="inline-flex items-center mt-4 text-primary-600 hover:text-primary-700"
          >
            <FiChevronLeft className="w-4 h-4 mr-1" />
            Back to Topics
          </Link>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className={`min-h-screen ${themeClasses.bg} flex items-center justify-center`}>
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h1 className={`text-2xl font-bold mb-2 ${themeClasses.text}`}>
            No Lessons Available
          </h1>
          <p className={themeClasses.secondaryText}>
            This topic doesn't have any lessons yet.
          </p>
        </div>
      </div>
    );
  }

  const currentLessonIndex = topic.lessons.findIndex(l => l.id === lesson.id);
  const prevLesson = topic.lessons[currentLessonIndex - 1];
  const nextLesson = topic.lessons[currentLessonIndex + 1];

  return (
    <div className={`min-h-screen ${themeClasses.bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Link
              to="/learn"
              className={`inline-flex items-center ${themeClasses.secondaryText} hover:text-primary-600 transition-colors`}
            >
              <FiChevronLeft className="w-4 h-4 mr-1" />
              Back to Topics
            </Link>
            <span className={`mx-2 ${themeClasses.secondaryText}`}>/</span>
            <span className={themeClasses.text}>{topic.title}</span>
          </div>
          
          <div className="flex items-center mb-4">
            <div className="text-3xl mr-4">{topic.icon}</div>
            <div>
              <h1 className={`text-3xl font-bold ${themeClasses.text}`}>
                {lesson.title}
              </h1>
              <p className={themeClasses.secondaryText}>
                {topic.description}
              </p>
            </div>
          </div>

          {/* Lesson Navigation */}
          {topic.lessons.length > 1 && (
            <div className={`flex flex-wrap gap-2 p-4 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} border`}>
              {topic.lessons.map((l, index) => (
                <Link
                  key={l.id}
                  to={`/learn/${topicId}/${l.id}`}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    l.id === lesson.id
                      ? `${themeClasses.activeBg} text-primary-600`
                      : `${themeClasses.text} ${themeClasses.hoverBg}`
                  }`}
                >
                  {index + 1}. {l.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Content Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('lesson')}
              className={`flex items-center px-4 py-2 rounded-t-lg font-medium transition-colors ${
                activeTab === 'lesson'
                  ? `${themeClasses.cardBg} ${themeClasses.text} ${themeClasses.border} border-b-0`
                  : `${themeClasses.secondaryText} ${themeClasses.hoverBg}`
              }`}
            >
              <FiBook className="w-4 h-4 mr-2" />
              Lesson
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center px-4 py-2 rounded-t-lg font-medium transition-colors ${
                activeTab === 'code'
                  ? `${themeClasses.cardBg} ${themeClasses.text} ${themeClasses.border} border-b-0`
                  : `${themeClasses.secondaryText} ${themeClasses.hoverBg}`
              }`}
            >
              <FiCode className="w-4 h-4 mr-2" />
              Code & Preview
            </button>
          </div>
        </div>

        {/* Content */}
        <div className={`${themeClasses.cardBg} ${themeClasses.border} border rounded-lg`}>
          {activeTab === 'lesson' ? (
            <div className="p-8">
              <div 
                className={`prose prose-lg max-w-none ${themeClasses.text}`}
                dangerouslySetInnerHTML={{ 
                  __html: lesson.content
                    .split('\n')
                    .map(line => {
                      if (line.startsWith('# ')) {
                        return `<h1 class="text-3xl font-bold mb-4 ${themeClasses.text}">${line.substring(2)}</h1>`;
                      }
                      if (line.startsWith('## ')) {
                        return `<h2 class="text-2xl font-semibold mb-3 mt-6 ${themeClasses.text}">${line.substring(3)}</h2>`;
                      }
                      if (line.startsWith('- ')) {
                        return `<li class="mb-1 ${themeClasses.secondaryText}">${line.substring(2)}</li>`;
                      }
                      if (line.includes('`') && !line.startsWith('```')) {
                        return `<p class="mb-4 ${themeClasses.secondaryText}">${line.replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm">$1</code>')}</p>`;
                      }
                      if (line.trim() === '') {
                        return '<br>';
                      }
                      return `<p class="mb-4 ${themeClasses.secondaryText}">${line}</p>`;
                    })
                    .join('')
                }}
              />
              
              <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <h3 className={`text-lg font-semibold mb-2 ${themeClasses.text}`}>
                  Example Code:
                </h3>
                <pre className="bg-gray-900 text-white p-4 rounded overflow-x-auto">
                  <code>{lesson.code}</code>
                </pre>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 h-96 lg:h-[600px]">
              {/* Code Editor */}
              <div className="flex flex-col">
                <div className={`px-4 py-2 ${themeClasses.border} border-b lg:border-r lg:border-b-0`}>
                  <h3 className={`font-semibold ${themeClasses.text}`}>
                    Code Editor
                  </h3>
                </div>
                <div className="flex-1">
                  <CodeEditor
                    code={currentCode}
                    language={lesson.language}
                    onChange={setCurrentCode}
                  />
                </div>
              </div>

              {/* Preview */}
              <div className="flex flex-col">
                <div className={`px-4 py-2 ${themeClasses.border} border-b`}>
                  <h3 className={`font-semibold ${themeClasses.text}`}>
                    Live Preview
                  </h3>
                </div>
                <div className="flex-1">
                  <PreviewPane code={currentCode} language={lesson.language} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          {prevLesson ? (
            <Link
              to={`/learn/${topicId}/${prevLesson.id}`}
              className={`flex items-center px-4 py-2 rounded-lg ${themeClasses.text} ${themeClasses.hoverBg} transition-colors`}
            >
              <FiChevronLeft className="w-4 h-4 mr-2" />
              Previous: {prevLesson.title}
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              to={`/learn/${topicId}/${nextLesson.id}`}
              className={`flex items-center px-4 py-2 rounded-lg ${themeClasses.text} ${themeClasses.hoverBg} transition-colors`}
            >
              Next: {nextLesson.title}
              <FiChevronRight className="w-4 h-4 ml-2" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningPage;