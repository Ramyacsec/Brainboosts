import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';
import HomePage from './components/Pages/HomePage';
import TopicsPage from './components/Pages/TopicsPage';
import LearningPage from './components/Pages/LearningPage';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          
          <div className="flex">
            <Sidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
            
            <main className="flex-1 lg:ml-0">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/learn" element={<TopicsPage />} />
                <Route path="/learn/:topicId" element={<LearningPage />} />
                <Route path="/learn/:topicId/:lessonId" element={<LearningPage />} />
              </Routes>
            </main>
          </div>
          
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;