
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
      // Standard WPM calculation: (characters / 5) / minutes
      // 5 characters is considered an average word
      const minutes = durationInSeconds / 60;
      
      // If the test just started (less than 1 second), don't calculate WPM yet
      if (minutes < 0.016) { // 1 second = 0.016 minutes
        return { wpm: 0, accuracy: 100 };
      }
      
      // Calculate WPM based on net WPM formula:
      // Net WPM = ((Characters / 5) - Errors) / Time(minutes)
      // We'll use correctChars directly instead of subtracting errors
      // since incorrectChars are already excluded from correctChars
      const wpm = Math.round((correctChars / 5) / minutes);
      
      // Calculate accuracy
      const totalCharsTyped = correctChars + incorrectChars;
      const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 100;
      
      return { wpm: wpm, accuracy };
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
  
  // Standard WPM calculation: (characters / 5) / minutes
  const minutes = Math.max(0.001, durationInSeconds / 60); // Prevent division by zero
  
  // Calculate net WPM (only counting correct characters)
  const wpm = Math.round((correctChars / 5) / minutes);
  
  // Calculate raw WPM (counting all keystrokes)
  const rawWpm = Math.round((totalCharsTyped / 5) / minutes);
  
  // Calculate accuracy
  const accuracy = totalCharsTyped > 0 ? Math.round((correctChars / totalCharsTyped) * 100) : 100;
  
  // Calculate consistency based on variance in time between keystrokes
  let consistency = 100;
  if (timeBetweenKeystrokes.length > 5) { // Need enough keystrokes for meaningful calculation
    // Filter out outliers (values that are more than 2 standard deviations from the mean)
    const filteredTimes = filterOutliers(timeBetweenKeystrokes);
    
    // Calculate coefficient of variation (CV) which is std dev / mean
    const avg = filteredTimes.reduce((a, b) => a + b, 0) / filteredTimes.length;
    const variances = filteredTimes.map(t => Math.pow(t - avg, 2));
    const variance = variances.reduce((a, b) => a + b, 0) / variances.length;
    const stdDev = Math.sqrt(variance);
    
    // Lower CV means more consistent typing
    // Map CV to a 0-100 scale where lower CV = higher consistency
    const cv = stdDev / avg;
    consistency = Math.max(0, Math.min(100, 100 - (cv * 100)));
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

// Helper function to filter outliers from an array
function filterOutliers(arr: number[]): number[] {
  if (arr.length < 5) return arr;
  
  // Calculate mean and standard deviation
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  const squaredDiffs = arr.map(val => Math.pow(val - mean, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / arr.length;
  const stdDev = Math.sqrt(variance);
  
  // Filter out values that are more than 2 standard deviations from the mean
  return arr.filter(val => Math.abs(val - mean) <= 2 * stdDev);
}

export const isTimeBasedTest = (mode: TestMode): boolean => {
  return ['time15', 'time30', 'time60', 'custom'].includes(mode) && 
    mode !== 'words25' && mode !== 'words50' && mode !== 'words100';
};
