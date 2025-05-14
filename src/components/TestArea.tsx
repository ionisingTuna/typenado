
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getRandomWords } from '../data/wordList';
import { TestMode, TestResult } from '../types';
import WordsDisplay from './test/WordsDisplay';
import TestProgressIndicator from './test/TestProgressIndicator';
import TestShortcuts from './test/TestShortcuts';
import { 
  getTestDuration, 
  getWordCount, 
  calculateLiveMetrics, 
  calculateTestResult,
  isTimeBasedTest
} from '../utils/testUtils';

interface TestAreaProps {
  mode: TestMode;
  customTime?: number;
  customWords?: number;
  onTestComplete: (result: TestResult) => void;
}

const TestArea: React.FC<TestAreaProps> = ({ mode, customTime, customWords, onTestComplete }) => {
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
  const resetTest = () => {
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
  };
  
  // Start the test when user begins typing
  const startTest = () => {
    if (!isActive) {
      setIsActive(true);
      setStartTime(Date.now());
      setLastCharTime(Date.now());
    }
  };

  // End the test
  const endTest = () => {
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
  };

  // Handle user input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Escape key to restart test
    if (e.key === 'Escape') {
      resetTest();
      e.preventDefault();
    }
    // Tab key to restart test (both after completion and during a test)
    if (e.key === 'Tab') {
      resetTest();
      e.preventDefault();
    }
  };

  // Scroll to current word
  const scrollToCurrentWord = () => {
    const currentRef = wordSpanRefs.current[wordIndex];
    if (currentRef) {
      currentRef.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  // Focus input on test area click
  const handleTestAreaClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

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
