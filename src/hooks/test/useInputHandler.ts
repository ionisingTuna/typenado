
import { useCallback } from 'react';
import { TestMode } from '../../types';
import { getWordCount, isTimeBasedTest } from '../../utils/testUtils';

interface UseInputHandlerProps {
  words: string[];
  input: string;
  wordIndex: number;
  startTime: number | null;
  lastCharTime: number | null;
  isActive: boolean;
  mode: TestMode;
  customWords?: number;
  setInput: (input: string) => void;
  setWordIndex: (index: number) => void;
  setCharIndex: (index: number) => void;
  setStartTime: (time: number | null) => void;
  setLastCharTime: (time: number | null) => void;
  setCorrectChars: (chars: number | ((prev: number) => number)) => void;
  setIncorrectChars: (chars: number | ((prev: number) => number)) => void;
  setIsActive: (active: boolean) => void;
  setTimeBetweenKeystrokes: (times: number[] | ((prev: number[]) => number[])) => void;
  startTest: () => void;
  endTest: () => void;
  scrollToCurrentWord: () => void;
}

export function useInputHandler({
  words,
  input,
  wordIndex,
  startTime,
  lastCharTime,
  isActive,
  mode,
  customWords,
  setInput,
  setWordIndex,
  setCharIndex,
  setLastCharTime,
  setCorrectChars,
  setIncorrectChars,
  setTimeBetweenKeystrokes,
  startTest,
  endTest,
  scrollToCurrentWord
}: UseInputHandlerProps) {
  // Handle character validation
  const validateCharacters = useCallback((typedWord: string, correctWord: string) => {
    let correctInWord = 0;
    
    // Compare each character
    for (let i = 0; i < Math.min(typedWord.length, correctWord.length); i++) {
      if (typedWord[i] === correctWord[i]) {
        correctInWord++;
      }
    }
    
    return {
      correctChars: correctInWord,
      incorrectChars: Math.max(typedWord.length, correctWord.length) - correctInWord
    };
  }, []);

  // Handle word completion
  const handleWordCompletion = useCallback((typedWord: string, currentWord: string) => {
    const isCorrect = typedWord === currentWord;
    
    if (isCorrect) {
      setCorrectChars(prev => prev + currentWord.length);
    } else {
      const { correctChars, incorrectChars } = validateCharacters(typedWord, currentWord);
      setCorrectChars(prev => prev + correctChars);
      setIncorrectChars(prev => prev + incorrectChars);
    }
    
    // Move to next word
    const nextIndex = wordIndex + 1;
    setWordIndex(nextIndex);
    setCharIndex(0);
    setInput('');
    
    // Check if test is complete for word-based tests
    if (!isTimeBasedTest(mode) && nextIndex >= getWordCount(mode, customWords)) {
      endTest();
      return true;
    }
    
    // Scroll words into view if necessary
    scrollToCurrentWord();
    return false;
  }, [
    wordIndex, mode, customWords, endTest, scrollToCurrentWord,
    setCorrectChars, setIncorrectChars, setWordIndex, 
    setCharIndex, setInput, validateCharacters
  ]);

  // Track keystroke timing
  const trackKeystroke = useCallback((currentTime: number, nextLength: number) => {
    if (nextLength <= input.length) return;
    if (lastCharTime !== null) {
      const timeDiff = Math.max(1, currentTime - lastCharTime);
      setTimeBetweenKeystrokes(prev => [...prev, timeDiff]);
    }
    setLastCharTime(currentTime);
  }, [lastCharTime, input.length, setLastCharTime, setTimeBetweenKeystrokes]);

  // Handle input change
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isActive) startTest();
    
    const inputValue = e.target.value;
    setInput(inputValue);
    
    // Record time between keystrokes for consistency calculation
    const currentTime = Date.now();
    trackKeystroke(currentTime, inputValue.length);
    
    const currentWord = words[wordIndex];
    
    // Handle space key (word completion)
    if (inputValue.endsWith(' ')) {
      const typedWord = inputValue.trim();
      const testCompleted = handleWordCompletion(typedWord, currentWord);
      if (testCompleted) return;
    } else {
      // Update character index for current input
      setCharIndex(inputValue.length);
    }
  }, [
    isActive, words, wordIndex, startTest, trackKeystroke,
    setInput, setCharIndex, handleWordCompletion
  ]);

  return { handleInputChange };
}
