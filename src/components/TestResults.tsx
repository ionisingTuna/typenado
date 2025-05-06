
import React, { useEffect } from 'react';
import { TestResult } from '../types';

interface TestResultsProps {
  result: TestResult;
  onRestart: () => void;
}

const TestResults: React.FC<TestResultsProps> = ({ result, onRestart }) => {
  // Add tab key listener for quick restart
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        onRestart();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onRestart]);

  const formatMode = (mode: string) => {
    if (mode.startsWith('time')) {
      return `${mode.replace('time', '')}s`;
    } else if (mode.startsWith('words')) {
      return `${mode.replace('words', '')} words`;
    }
    return mode;
  };

  return (
    <div className="w-full max-w-4xl animate-fade-in">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div className="flex flex-col items-center">
          <span className="text-5xl font-bold">{result.wpm}</span>
          <span className="uppercase text-xs mt-1">WPM</span>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-5xl font-bold">{result.accuracy}%</span>
          <span className="uppercase text-xs mt-1">Accuracy</span>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-5xl font-bold">{result.rawWpm}</span>
          <span className="uppercase text-xs mt-1">Raw WPM</span>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-5xl font-bold">{result.consistency}%</span>
          <span className="uppercase text-xs mt-1">Consistency</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-black text-white p-4">
          <div className="text-xs uppercase mb-1">Mode</div>
          <div>{formatMode(result.mode)}</div>
        </div>
        
        <div className="bg-black text-white p-4">
          <div className="text-xs uppercase mb-1">Characters</div>
          <div>{result.correctChars}/{result.charsTyped}</div>
        </div>
        
        <div className="bg-black text-white p-4">
          <div className="text-xs uppercase mb-1">Time</div>
          <div>{Math.round((new Date(result.date).getTime() - new Date(result.date).getTime() + result.duration * 1000) / 1000)}s</div>
        </div>
        
        <div className="bg-black text-white p-4">
          <div className="text-xs uppercase mb-1">Words</div>
          <div>{result.wordIndex}</div>
        </div>
      </div>
      
      <button 
        onClick={onRestart}
        className="mode-button w-full md:w-auto"
      >
        Restart Test (or press Tab)
      </button>
    </div>
  );
};

export default TestResults;
