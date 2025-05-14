
import React from 'react';
import { TestMode, TestResult } from '../types';
import WordsDisplay from './test/WordsDisplay';
import TestProgressIndicator from './test/TestProgressIndicator';
import TestShortcuts from './test/TestShortcuts';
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

  return (
    <div 
      className="w-full max-w-4xl flex flex-col items-center justify-center px-4 py-8"
      onClick={handleTestAreaClick}
    >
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
      
      <div className="w-full mt-4 mb-8">
        <WordsDisplay 
          words={words}
          wordIndex={wordIndex}
          charIndex={charIndex}
          input={input}
          wordSpanRefs={wordSpanRefs}
        />
      </div>
      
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
      />
      
      <TestShortcuts />
    </div>
  );
};

export default TestArea;
