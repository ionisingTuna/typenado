
import { TestMode, TestResult } from '../types';
import { getRandomWords } from '../data/wordList';

// Determine test parameters based on mode
export const getTestDuration = (mode: TestMode, customTime?: number): number | null => {
  switch (mode) {
    case 'time15': return 15;
    case 'time30': return 30;
    case 'time60': return 60;
    case 'custom': return customTime || 30;
    default: return null; // For word count tests
  }
};

export const getWordCount = (mode: TestMode, customWords?: number): number => {
  switch (mode) {
    case 'words25': return 25;
    case 'words50': return 50;
    case 'words100': return 100;
    case 'custom': return customWords || 50;
    default: return 200; // For time-based tests, load more words than needed
  }
};

export const calculateLiveMetrics = (
  startTime: number | null,
  correctChars: number,
  incorrectChars: number
): { wpm: number, accuracy: number } => {
  if (startTime) {
    const durationInSeconds = (Date.now() - startTime) / 1000;
    
    if (durationInSeconds > 0) {
      // Calculate WPM
      const minutes = durationInSeconds / 60;
      const wpm = Math.round((correctChars / 5) / minutes);
      
      // Calculate accuracy
      const totalCharsTyped = correctChars + incorrectChars;
      const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 100;
      
      return { wpm: wpm || 0, accuracy };
    }
  }
  return { wpm: 0, accuracy: 100 };
};

export const calculateTestResult = (
  startTime: number | null, 
  endTime: number,
  correctChars: number,
  incorrectChars: number,
  wordIndex: number,
  mode: TestMode,
  customTime?: number,
  customWords?: number,
  timeBetweenKeystrokes: number[] = []
): TestResult => {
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
  
  return {
    wpm,
    accuracy,
    rawWpm,
    consistency: Math.round(consistency),
    date: new Date().toISOString(),
    mode,
    duration: mode.startsWith('time') ? getTestDuration(mode, customTime) || 0 : getWordCount(mode, customWords),
    charsTyped: totalCharsTyped,
    correctChars,
    incorrectChars,
    wordIndex
  };
};

export const isTimeBasedTest = (mode: TestMode): boolean => {
  return ['time15', 'time30', 'time60', 'custom'].includes(mode) && 
    mode !== 'words25' && mode !== 'words50' && mode !== 'words100';
};
