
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

  return { handleInputChange };
}
