
import React, { useEffect } from 'react';
import { TestMode, TestResult } from '../types';
import WordsDisplay from './test/WordsDisplay';
import TestProgressIndicator from './test/TestProgressIndicator';
import TestShortcuts from './test/TestShortcuts';
import LiveWpmGraph from './test/LiveWpmGraph';
import { useTestInput } from '../hooks/useTestInput';

interface TestAreaProps {
  mode: TestMode;
  customTime?: number;
  customWords?: number;
  onTestComplete: (result: TestResult) => void;
}

const TestArea: React.FC<TestAreaProps> = ({ mode, customTime, customWords, onTestComplete }) => {
  // We're using the same hook interface, so the components don't need to change
  const {
    words,
    input,
    wordIndex,
    charIndex,
    startTime,
    timeLeft,
    isActive,
    liveWpm,
    liveAccuracy,
    inputRef,
    wordSpanRefs,
    handleInputChange,
    handleKeyDown,
    handleTestAreaClick,
    resetTest
  } = useTestInput({
    mode,
    customTime,
    customWords,
    onTestComplete
  });

  // Ensure the input field receives focus when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center justify-center px-4 py-8">
      <TestProgressIndicator 
        mode={mode}
        isActive={isActive}
        startTime={startTime}
        timeLeft={timeLeft}
        wordIndex={wordIndex}
        customTime={customTime}
        customWords={customWords}
        liveWpm={liveWpm}
        liveAccuracy={liveAccuracy}
      />
      
      {/* Add LiveWpmGraph component */}
      {isActive && startTime && (
        <LiveWpmGraph
          isActive={isActive}
          startTime={startTime}
          liveWpm={liveWpm}
        />
      )}
      
      <div className="w-full mt-4 mb-8 rounded-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-4" onClick={handleTestAreaClick}>
        <WordsDisplay 
          words={words}
          wordIndex={wordIndex}
          charIndex={charIndex}
          input={input}
          wordSpanRefs={wordSpanRefs}
        />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="absolute opacity-0 h-0"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck="false"
          aria-label="Type here"
        />
      </div>
      <button type="button" className="mode-button" onClick={() => { resetTest(); handleTestAreaClick(); }}>
        Restart test
      </button>
      <TestShortcuts />
    </div>
  );
};

export default TestArea;
