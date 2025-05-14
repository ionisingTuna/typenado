
import { useState, useEffect, useRef, useCallback } from 'react';
import { TestMode, TestResult } from '../types';
import { 
  getTestDuration, 
  getWordCount, 
  calculateLiveMetrics, 
  calculateTestResult,
  isTimeBasedTest
} from '../utils/testUtils';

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
  const [input, setInput] = useState<string>('');
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [lastCharTime, setLastCharTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [correctChars, setCorrectChars] = useState<number>(0);
  const [incorrectChars, setIncorrectChars] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [timeBetweenKeystrokes, setTimeBetweenKeystrokes] = useState<number[]>([]);
  const [liveWpm, setLiveWpm] = useState<number>(0);
  const [liveAccuracy, setLiveAccuracy] = useState<number>(100);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const wordSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Initialize the test
  useEffect(() => {
    resetTest();
  }, [mode, customTime, customWords]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    
    // If this is a time-based test and it's active
    if (isActive && startTime && isTimeBasedTest(mode)) {
      const duration = getTestDuration(mode, customTime);
      if (duration) {
        interval = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const remaining = Math.max(0, duration - elapsed);
          setTimeLeft(remaining);
          
          // Update live metrics
          const metrics = calculateLiveMetrics(startTime, correctChars, incorrectChars);
          setLiveWpm(metrics.wpm);
          setLiveAccuracy(metrics.accuracy);
          
          if (remaining === 0) {
            endTest();
          }
        }, 100);
      }
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, startTime, mode, correctChars, incorrectChars]);

  // Function to reset the test
  const resetTest = useCallback(() => {
    // Import here to avoid circular dependencies
    const { getRandomWords } = require('../data/wordList');
    
    const wordCount = getWordCount(mode, customWords);
    const newWords = getRandomWords(wordCount);
    setWords(newWords);
    setInput('');
    setWordIndex(0);
    setCharIndex(0);
    setStartTime(null);
    setEndTime(null);
    setCorrectChars(0);
    setIncorrectChars(0);
    setIsActive(false);
    setTimeLeft(getTestDuration(mode, customTime));
    setTimeBetweenKeystrokes([]);
    setLiveWpm(0);
    setLiveAccuracy(100);
    wordSpanRefs.current = newWords.map(() => null);
    
    // Focus on the input field
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [mode, customTime, customWords]);

  // Start the test when user begins typing
  const startTest = useCallback(() => {
    if (!isActive) {
      setIsActive(true);
      setStartTime(Date.now());
      setLastCharTime(Date.now());
    }
  }, [isActive]);

  // End the test
  const endTest = useCallback(() => {
    if (isActive) {
      const endTime = Date.now();
      setEndTime(endTime);
      setIsActive(false);
      
      const result = calculateTestResult(
        startTime,
        endTime,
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
  }, [isActive, startTime, correctChars, incorrectChars, wordIndex, mode, customTime, customWords, timeBetweenKeystrokes, onTestComplete]);

  // Handle user input
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isActive) startTest();
    
    const inputValue = e.target.value;
    setInput(inputValue);
    
    // Record time between keystrokes for consistency calculation
    const currentTime = Date.now();
    if (lastCharTime && inputValue.length > input.length) { // Only on key press, not backspace
      const timeDiff = currentTime - lastCharTime;
      setTimeBetweenKeystrokes(prev => [...prev, timeDiff]);
    }
    setLastCharTime(currentTime);
    
    const currentWord = words[wordIndex];
    
    // Handle space key (word completion)
    if (inputValue.endsWith(' ')) {
      const typedWord = inputValue.trim();
      const isCorrect = typedWord === currentWord;
      
      // Update correct/incorrect character counts
      if (isCorrect) {
        setCorrectChars(prev => prev + currentWord.length);
      } else {
        // Calculate correct and incorrect chars for this word
        let correctInWord = 0;
        for (let i = 0; i < Math.min(typedWord.length, currentWord.length); i++) {
          if (typedWord[i] === currentWord[i]) {
            correctInWord++;
          }
        }
        
        setCorrectChars(prev => prev + correctInWord);
        setIncorrectChars(prev => prev + (Math.max(typedWord.length, currentWord.length) - correctInWord));
      }
      
      // Move to next word
      const nextIndex = wordIndex + 1;
      setWordIndex(nextIndex);
      setCharIndex(0);
      setInput('');
      
      // Check if test is complete for word-based tests
      if (!isTimeBasedTest(mode) && nextIndex >= getWordCount(mode, customWords)) {
        endTest();
        return;
      }
      
      // Scroll words into view if necessary
      scrollToCurrentWord();
    } else {
      // Update character index for current input
      setCharIndex(inputValue.length);
    }
    
    // Update live metrics
    const metrics = calculateLiveMetrics(startTime, correctChars, incorrectChars);
    setLiveWpm(metrics.wpm);
    setLiveAccuracy(metrics.accuracy);
  }, [isActive, input, words, wordIndex, startTest, startTime, correctChars, incorrectChars, mode, customWords]);

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Escape key to restart test
    if (e.key === 'Escape') {
      resetTest();
      e.preventDefault();
    }
    // Tab key to restart test (both after completion and during a test)
    else if (e.key === 'Tab') {
      resetTest();
      e.preventDefault();
      // Make sure the input still has focus after resetting
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 0);
    }
  }, [resetTest]);

  // Scroll to current word
  const scrollToCurrentWord = useCallback(() => {
    const currentRef = wordSpanRefs.current[wordIndex];
    if (currentRef) {
      currentRef.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [wordIndex]);

  // Focus input on test area click
  const handleTestAreaClick = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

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
