
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ModeSelector from '../components/ModeSelector';
import TestArea from '../components/TestArea';
import TestResults from '../components/TestResults';
import Stats from '../components/Stats';
import CrtMode from '../components/CrtMode';
import { TestConfig, TestResult } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';

const Index = () => {
  const [testConfig, setTestConfig] = useState<TestConfig>({
    mode: 'time30',
    customTime: 30,
    customWords: 50
  });
  
  const [currentResult, setCurrentResult] = useState<TestResult | null>(null);
  const [results, setResults] = useLocalStorage<TestResult[]>('typing-test-results', []);
  const [showStats, setShowStats] = useState(false);
  const [crtMode, setCrtMode] = useState(false);

  const handleTestComplete = (result: TestResult) => {
    setCurrentResult(result);
    setResults(prev => [result, ...prev]);
  };

  const handleRestart = () => {
    setCurrentResult(null);
  };

  const handleDeleteResult = (date: string) => {
    setResults(prev => prev.filter(result => result.date !== date));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Easter egg: toggle CRT mode with 'c' key
      if (e.key === 'c' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCrtMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <CrtMode active={crtMode} />
      <Header />
      
      <main className="flex flex-col items-center justify-center flex-grow w-full px-4">
        <ModeSelector config={testConfig} onConfigChange={setTestConfig} />
        
        {!currentResult ? (
          <TestArea 
            mode={testConfig.mode}
            customTime={testConfig.customTime}
            customWords={testConfig.customWords}
            onTestComplete={handleTestComplete}
          />
        ) : (
          <TestResults result={currentResult} onRestart={handleRestart} />
        )}
        
        {results.length > 0 && (
          <div className="mt-8 w-full max-w-4xl">
            <button 
              onClick={() => setShowStats(!showStats)}
              className="mode-button w-full"
            >
              {showStats ? 'Hide Stats' : 'Show Stats'}
            </button>
            
            {showStats && <Stats results={results} onDeleteResult={handleDeleteResult} />}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
