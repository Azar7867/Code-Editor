import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { EditorProvider } from './context/EditorContext';

import HomePage from './pages/HomePage';
import EditorPage from './pages/EditorPage';
import FeaturesPage from './pages/FeaturesPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <ThemeProvider>
      <EditorProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary transition-colors duration-300 relative overflow-x-hidden selection:bg-accent-cyan/30">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/editor" element={<EditorPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </div>
          <Toaster 
            position="bottom-right"
            toastOptions={{
              className: 'glassmorphism text-text-primary border-border',
              style: {
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                backdropFilter: 'blur(10px)',
              },
            }}
          />
        </Router>
      </EditorProvider>
    </ThemeProvider>
  );
}

export default App;
