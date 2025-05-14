
import { useState, useRef, useCallback } from 'react';

interface UseTestStateProps {
  onCharCountChange?: (correct: number, incorrect: number) => void;
}

interface UseTestStateReturn {
  input: string;
  wordIndex: number;
  charIndex: number;
  startTime: number | null;
  lastCharTime: number | null;
  endTime: number | null;
  correctChars: number;
  incorrectChars: number;
  isActive: boolean;
  timeBetweenKeystrokes: number[];
  inputRef: React.RefObject<HTMLInputElement>;
  wordSpanRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  setWordIndex: React.Dispatch<React.SetStateAction<number>>;
  setCharIndex: React.Dispatch<React.SetStateAction<number>>;
  setStartTime: React.Dispatch<React.SetStateAction<number | null>>;
  setLastCharTime: React.Dispatch<React.SetStateAction<number | null>>;
  setEndTime: React.Dispatch<React.SetStateAction<number | null>>;
  setCorrectChars: React.Dispatch<React.SetStateAction<number>>;
  setIncorrectChars: React.Dispatch<React.SetStateAction<number>>;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setTimeBetweenKeystrokes: React.Dispatch<React.SetStateAction<number[]>>;
  initWordSpanRefs: (count: number) => void;
  resetState: () => void;
}

export function useTestState({ onCharCountChange }: UseTestStateProps = {}): UseTestStateReturn {
  const [input, setInput] = useState<string>('');
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [lastCharTime, setLastCharTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [correctChars, setCorrectChars] = useState<number>(0);
  const [incorrectChars, setIncorrectChars] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [timeBetweenKeystrokes, setTimeBetweenKeystrokes] = useState<number[]>([]);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const wordSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Update callback when char counts change
  const updateCorrectChars = useCallback((value: number | ((prev: number) => number)) => {
    setCorrectChars(currentValue => {
      const newValue = typeof value === 'function' ? value(currentValue) : value;
      if (onCharCountChange) {
        onCharCountChange(newValue, incorrectChars);
      }
      return newValue;
    });
  }, [incorrectChars, onCharCountChange]);

  const updateIncorrectChars = useCallback((value: number | ((prev: number) => number)) => {
    setIncorrectChars(currentValue => {
      const newValue = typeof value === 'function' ? value(currentValue) : value;
      if (onCharCountChange) {
        onCharCountChange(correctChars, newValue);
      }
      return newValue;
    });
  }, [correctChars, onCharCountChange]);

  const initWordSpanRefs = useCallback((count: number) => {
    wordSpanRefs.current = Array(count).fill(null);
  }, []);

  const resetState = useCallback(() => {
    setInput('');
    setWordIndex(0);
    setCharIndex(0);
    setStartTime(null);
    setEndTime(null);
    setLastCharTime(null);
    setCorrectChars(0);
    setIncorrectChars(0);
    setIsActive(false);
    setTimeBetweenKeystrokes([]);
    
    // Focus on the input field
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return {
    input, wordIndex, charIndex, startTime, lastCharTime, endTime,
    correctChars, incorrectChars, isActive, timeBetweenKeystrokes,
    inputRef, wordSpanRefs,
    setInput, setWordIndex, setCharIndex, setStartTime,
    setLastCharTime, setEndTime,
    setCorrectChars: updateCorrectChars,
    setIncorrectChars: updateIncorrectChars,
    setIsActive, setTimeBetweenKeystrokes,
    initWordSpanRefs,
    resetState
  };
}
