
import { useCallback, useEffect } from 'react';
import { TestMode } from '../../types';
import { getWordCount, isTimeBasedTest } from '../../utils/testUtils';

interface UseTestHandlersProps {
  words: string[];
  input: string;
  wordIndex: number;
  startTime: number | null;
  lastCharTime: number | null;
  isActive: boolean;
  mode: TestMode;
  customWords?: number;
  inputRef: React.RefObject<HTMLInputElement>;
  wordSpanRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  setInput: (input: string) => void;
  setWordIndex: (index: number) => void;
  setCharIndex: (index: number) => void;
  setStartTime: (time: number | null) => void;
  setLastCharTime: (time: number | null) => void;
  setCorrectChars: (chars: number | ((prev: number) => number)) => void;
  setIncorrectChars: (chars: number | ((prev: number) => number)) => void;
  setIsActive: (active: boolean) => void;
  setTimeBetweenKeystrokes: (times: number[] | ((prev: number[]) => number[])) => void;
  resetState: () => void;
  onComplete: () => void;
}

export function useTestHandlers({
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
  onComplete
}: UseTestHandlersProps) {
  // Start the test when user begins typing
  const startTest = useCallback(() => {
    if (!isActive) {
      setIsActive(true);
      setStartTime(Date.now());
      setLastCharTime(Date.now());
    }
  }, [isActive, setIsActive, setStartTime, setLastCharTime]);

  // End the test
  const endTest = useCallback(() => {
    if (isActive) {
      setIsActive(false);
      onComplete();
    }
  }, [isActive, onComplete, setIsActive]);

  // Scroll to current word
  const scrollToCurrentWord = useCallback(() => {
    const currentRef = wordSpanRefs.current[wordIndex];
    if (currentRef) {
      currentRef.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [wordIndex, wordSpanRefs]);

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
  }, [
    isActive, input, words, wordIndex, startTest, lastCharTime,
    setInput, setLastCharTime, setWordIndex, setCharIndex, 
    setCorrectChars, setIncorrectChars, scrollToCurrentWord,
    mode, customWords, endTest
  ]);

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Escape key to restart test
    if (e.key === 'Escape') {
      resetState();
      e.preventDefault();
    }
    // Tab key to restart test (both after completion and during a test)
    else if (e.key === 'Tab') {
      resetState();
      e.preventDefault();
      // Make sure the input still has focus after resetting
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 0);
    }
  }, [resetState, inputRef]);

  // Focus input on test area click
  const handleTestAreaClick = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);
  
  // Add a global click handler to check and recover focus if needed
  useEffect(() => {
    // Recovery function to check if test is active but input is not focused
    const checkAndRecoverFocus = () => {
      if (isActive && inputRef.current && document.activeElement !== inputRef.current) {
        inputRef.current.focus();
        console.log('TypeNado: Recovered input focus');
      }
    };
    
    // Listen for clicks anywhere in the document
    document.addEventListener('click', checkAndRecoverFocus);
    
    // Also set up a periodic check every 3 seconds to recover focus if lost
    const intervalId = setInterval(checkAndRecoverFocus, 3000);
    
    return () => {
      document.removeEventListener('click', checkAndRecoverFocus);
      clearInterval(intervalId);
    };
  }, [isActive, inputRef]);

  return {
    handleInputChange,
    handleKeyDown,
    handleTestAreaClick,
    startTest,
    endTest,
    scrollToCurrentWord
  };
}
