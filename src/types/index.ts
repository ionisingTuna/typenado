
export type TestMode = 'time15' | 'time30' | 'time60' | 'words25' | 'words50' | 'words100' | 'custom';

export interface TestResult {
  wpm: number;
  accuracy: number;
  rawWpm: number;
  consistency: number;
  date: string;
  mode: TestMode;
  duration: number; // Time in seconds or number of words
  charsTyped: number;
  correctChars: number;
  incorrectChars: number;
  wordIndex: number;
}

export interface TestConfig {
  mode: TestMode;
  customTime?: number; // For custom time mode
  customWords?: number; // For custom word mode
}
