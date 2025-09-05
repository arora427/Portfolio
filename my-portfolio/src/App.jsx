// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import FloatingElements from './components/FloatingElements';
import LoadingAnimation from './components/LoadingAnimation';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const [isLoading, setIsLoading] = useState(false); // Temporarily disable loading

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <ErrorBoundary>
      <ThemeProvider>
        {isLoading && <LoadingAnimation onComplete={handleLoadingComplete} />}
        
        <div className="relative min-h-screen text-slate-900 dark:text-white bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300 overflow-x-hidden">
          {/* Animated Background Components */}
          <AnimatedBackground />
          <FloatingElements />
          
          {/* Main Content */}
          <div className="relative z-10">
            <Header />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;