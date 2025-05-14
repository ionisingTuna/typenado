
import { useState, useEffect, useCallback } from 'react';
import { TestMode, TestResult } from '../../types';
import { 
  getTestDuration,
  calculateTestResult,
  isTimeBasedTest
} from '../../utils/testUtils';
import { useTestWords } from './useTestWords';
import { useTestState } from './useTestState';
import { useTestHandlers } from './useTestHandlers';
import { useTestTimer } from './useTestTimer';

interface UseTestInputProps {
  mode: TestMode;
  customTime?: number;
  customWords?: number;
  onTestComplete: (result: TestResult) => void;
}

interface UseTestInputReturn {
  words: string[];
  input: string;
  wordIndex: number;
  charIndex: number;
  startTime: number | null;
  timeLeft: number | null;
  isActive: boolean;
  liveWpm: number;
  liveAccuracy: number;
  inputRef: React.RefObject<HTMLInputElement>;
  wordSpanRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleTestAreaClick: () => void;
  resetTest: () => void;
}

export function useTestInput({
  mode,
  customTime,
  customWords,
  onTestComplete
}: UseTestInputProps): UseTestInputReturn {
  const [words, setWords] = useState<string[]>([]);
  
  // Get test state management
  const {
    input, wordIndex, charIndex, startTime, lastCharTime, endTime,
    correctChars, incorrectChars, isActive, timeBetweenKeystrokes,
    inputRef, wordSpanRefs,
    setInput, setWordIndex, setCharIndex, setStartTime,
    setLastCharTime, setEndTime, setCorrectChars, setIncorrectChars,
    setIsActive, setTimeBetweenKeystrokes, initWordSpanRefs, resetState
  } = useTestState();

  // Get words generation functionality
  const { getWords } = useTestWords({ mode, customWords });
  
  // End test handler
  const handleTestEnd = useCallback(() => {
    if (isActive) {
      const currentEndTime = Date.now();
      setEndTime(currentEndTime);
      setIsActive(false);
      
      const result = calculateTestResult(
        startTime,
        currentEndTime,
        correctChars,
        incorrectChars,
        wordIndex,
        mode,
        customTime,
        customWords,
        timeBetweenKeystrokes
      );
      
      onTestComplete(result);
    }
  }, [
    isActive, setEndTime, setIsActive, startTime, correctChars, 
    incorrectChars, wordIndex, mode, customTime, customWords, 
    timeBetweenKeystrokes, onTestComplete
  ]);
  
  // Get timer functionality
  const { timeLeft, liveWpm, liveAccuracy } = useTestTimer({
    mode,
    customTime,
    isActive,
    startTime,
    correctChars,
    incorrectChars,
    onTestEnd: handleTestEnd
  });
  
  // Get input handlers
  const {
    handleInputChange,
    handleKeyDown,
    handleTestAreaClick
  } = useTestHandlers({
    words,
    input,
    wordIndex,
    startTime,
    lastCharTime,
    isActive,
    mode,
    customWords,
    inputRef,
    wordSpanRefs,
    setInput,
    setWordIndex,
    setCharIndex,
    setStartTime,
    setLastCharTime,
    setCorrectChars,
    setIncorrectChars,
    setIsActive,
    setTimeBetweenKeystrokes,
    resetState,
    onComplete: handleTestEnd
  });

  // Function to reset the test
  const resetTest = useCallback(() => {
    const newWords = getWords();
    setWords(newWords);
    resetState();
    initWordSpanRefs(newWords.length);
  }, [getWords, resetState, initWordSpanRefs]);

  // Initialize the test
  useEffect(() => {
    resetTest();
  }, [mode, customTime, customWords, resetTest]);

  return {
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
  };
}
