
import { useCallback } from 'react';
import { TestMode } from '../../types';
import { useFocusManagement } from './useFocusManagement';
import { useKeyboardHandlers } from './useKeyboardHandlers';
import { useInputHandler } from './useInputHandler';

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

  // Use the extracted hook for focus management
  const { handleTestAreaClick } = useFocusManagement({
    isActive,
    inputRef
  });

  // Use the extracted hook for keyboard handlers
  const { handleKeyDown } = useKeyboardHandlers({
    resetState,
    inputRef
  });

  // Use the extracted hook for input handling
  const { handleInputChange } = useInputHandler({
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
    setStartTime,
    setLastCharTime,
    setCorrectChars,
    setIncorrectChars,
    setIsActive,
    setTimeBetweenKeystrokes,
    startTest,
    endTest,
    scrollToCurrentWord
  });

  return {
    handleInputChange,
    handleKeyDown,
    handleTestAreaClick,
    startTest,
    endTest,
    scrollToCurrentWord
  };
}
