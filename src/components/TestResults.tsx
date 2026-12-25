
import React, { useEffect, useRef } from 'react';
import { TestResult } from '../types';

interface TestResultsProps {
  result: TestResult;
  onRestart: () => void;
}

const TestResults: React.FC<TestResultsProps> = ({ result, onRestart }) => {
  const summary = useRef<HTMLHeadingElement>(null);
  useEffect(() => { summary.current?.focus(); }, []);

  const formatMode = (mode: string) => {
    if (mode.startsWith('time')) {
      return `${mode.replace('time', '')}s`;
    } else if (mode.startsWith('words')) {
      return `${mode.replace('words', '')} words`;
    }
    return mode;
  };

  return (
    <section className="w-full max-w-4xl" aria-labelledby="test-results-title">
      <h1 id="test-results-title" ref={summary} tabIndex={-1} className="text-3xl font-bold mb-6">Test results</h1>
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
          <div>{result.duration}s</div>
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
        Restart test
      </button>
    </section>
  );
};

export default TestResults;
