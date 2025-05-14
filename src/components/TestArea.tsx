import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getRandomWords } from '../data/wordList';
import { TestMode, TestResult } from '../types';
import { Progress } from './ui/progress';
import { Timer, ArrowRight } from 'lucide-react';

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

  // Determine test parameters based on mode
  const getTestDuration = useCallback(() => {
    switch (mode) {
      case 'time15': return 15;
      case 'time30': return 30;
      case 'time60': return 60;
      case 'custom': return customTime || 30;
      default: return null; // For word count tests
    }
  }, [mode, customTime]);

  const getWordCount = useCallback(() => {
    switch (mode) {
      case 'words25': return 25;
      case 'words50': return 50;
      case 'words100': return 100;
      case 'custom': return customWords || 50;
      default: return 200; // For time-based tests, load more words than needed
    }
  }, [mode, customWords]);

  // Initialize the test
  useEffect(() => {
    resetTest();
  }, [mode, customTime, customWords]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    
    // If this is a time-based test and it's active
    if (isActive && startTime && ['time15', 'time30', 'time60', 'custom'].includes(mode) && mode !== 'words25' && mode !== 'words50' && mode !== 'words100') {
      const duration = getTestDuration();
      if (duration) {
        interval = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const remaining = Math.max(0, duration - elapsed);
          setTimeLeft(remaining);
          
          // Calculate live WPM and accuracy
          calculateLiveMetrics();
          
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

  // Calculate live metrics
  const calculateLiveMetrics = () => {
    if (startTime) {
      const durationInSeconds = (Date.now() - startTime) / 1000;
      
      if (durationInSeconds > 0) {
        // Calculate WPM
        const minutes = durationInSeconds / 60;
        const wpm = Math.round((correctChars / 5) / minutes);
        setLiveWpm(wpm || 0);
        
        // Calculate accuracy
        const totalCharsTyped = correctChars + incorrectChars;
        const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 100;
        setLiveAccuracy(accuracy);
      }
    }
  };

  // Function to reset the test
  const resetTest = () => {
    const wordCount = getWordCount();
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
    setTimeLeft(getTestDuration());
    setTimeBetweenKeystrokes([]);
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
      
      const durationInSeconds = (endTime - (startTime || endTime)) / 1000;
      const totalCharsTyped = correctChars + incorrectChars;
      
      // Calculate WPM: (characters / 5) / minutes
      const minutes = durationInSeconds / 60;
      const wpm = Math.round((correctChars / 5) / minutes);
      const rawWpm = Math.round((totalCharsTyped / 5) / minutes);
      
      // Calculate accuracy
      const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 100;
      
      // Calculate consistency based on variance in time between keystrokes
      let consistency = 100;
      if (timeBetweenKeystrokes.length > 1) {
        const avg = timeBetweenKeystrokes.reduce((a, b) => a + b, 0) / timeBetweenKeystrokes.length;
        const variances = timeBetweenKeystrokes.map(t => Math.pow(t - avg, 2));
        const variance = variances.reduce((a, b) => a + b, 0) / variances.length;
        const stdDev = Math.sqrt(variance);
        // Lower stdDev means more consistent typing
        consistency = Math.max(0, Math.min(100, 100 - (stdDev / avg) * 100));
      }
      
      const result: TestResult = {
        wpm,
        accuracy,
        rawWpm,
        consistency: Math.round(consistency),
        date: new Date().toISOString(),
        mode,
        duration: mode.startsWith('time') ? getTestDuration() || 0 : getWordCount(),
        charsTyped: totalCharsTyped,
        correctChars,
        incorrectChars,
        wordIndex
      };
      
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
      if (['words25', 'words50', 'words100'].includes(mode) && nextIndex >= getWordCount()) {
        endTest();
        return;
      }
      
      // Scroll words into view if necessary
      scrollToCurrentWord();
    } else {
      // Update character index for current input
      setCharIndex(inputValue.length);
    }
    
    // Add live metrics calculation
    calculateLiveMetrics();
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

  // Render progress based on test mode
  const renderProgressBar = () => {
    if (!isActive && !startTime) {
      return <Progress value={0} className="mt-4" />;
    }
    
    if (['time15', 'time30', 'time60', 'custom'].includes(mode) && mode !== 'words25' && mode !== 'words50' && mode !== 'words100') {
      // Time-based test
      const duration = getTestDuration() || 0;
      const progress = timeLeft !== null ? (timeLeft / duration) * 100 : 100;
      return <Progress value={progress} className="mt-4" />;
    } else {
      // Word-based test
      const wordCount = getWordCount();
      const progress = (wordIndex / wordCount) * 100;
      return <Progress value={progress} className="mt-4" />;
    }
  };

  // Render the timer/counter
  const renderTestProgress = () => {
    if (!isActive && !startTime) {
      // Test hasn't started
      return <div className="text-black text-xl">Start typing to begin</div>;
    }
    
    if (['time15', 'time30', 'time60', 'custom'].includes(mode) && mode !== 'words25' && mode !== 'words50' && mode !== 'words100') {
      // Time-based test
      return (
        <div className="text-black text-xl flex items-center">
          <Timer className="inline-block mr-2" /> 
          <span>{timeLeft || 0}s</span>
        </div>
      );
    } else {
      // Word-based test
      return (
        <div className="text-black text-xl flex items-center">
          <ArrowRight className="inline-block mr-2" />
          <span>{wordIndex}/{getWordCount()} words</span>
        </div>
      );
    }
  };

  // Rendering words with proper styling
  const renderWords = () => {
    return (
      <div 
        className="text-xl leading-relaxed tracking-wide overflow-hidden max-h-[40vh]"
        style={{ wordBreak: 'break-word' }}
      >
        {words.map((word, wIndex) => (
          <span
            key={wIndex}
            ref={el => wordSpanRefs.current[wIndex] = el}
            className={`mr-2 ${wordIndex === wIndex ? 'relative' : wIndex < wordIndex ? 'opacity-50' : ''}`}
          >
            {word.split('').map((char, cIndex) => {
              let className = 'character';
              
              // Only style the current word's characters
              if (wIndex === wordIndex) {
                const inputChar = input[cIndex];
                if (cIndex < input.length) {
                  className += inputChar === char ? ' character-correct' : ' character-incorrect';
                }
                if (cIndex === charIndex) {
                  className += ' character-current';
                }
              }
              
              return <span key={cIndex} className={className}>{char}</span>;
            })}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div 
      className="w-full max-w-4xl flex flex-col items-center justify-center px-4 py-8"
      onClick={handleTestAreaClick}
    >
      <div className="w-full flex justify-between mb-2">
        {renderTestProgress()}
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold">{liveWpm}</span>
            <span className="text-xs uppercase">WPM</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold">{liveAccuracy}%</span>
            <span className="text-xs uppercase">ACC</span>
          </div>
        </div>
      </div>
      
      {renderProgressBar()}
      
      <div className="w-full mt-4 mb-8">
        {renderWords()}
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
      
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <div>Press <span className="px-1 bg-black text-white">ESC</span> to reset</div>
        <div>Press <span className="px-1 bg-black text-white">TAB</span> to restart test</div>
      </div>
    </div>
  );
};

export default TestArea;
