
import { useCallback } from 'react';
import { getRandomWords } from '../../data/wordList';
import { TestMode } from '../../types';
import { getWordCount } from '../../utils/testUtils';

interface UseTestWordsProps {
  mode: TestMode;
  customWords?: number;
}

interface UseTestWordsReturn {
  getWords: () => string[];
}

export function useTestWords({ mode, customWords }: UseTestWordsProps): UseTestWordsReturn {
  const getWords = useCallback(() => {
    // Get random words based on the mode and custom word count
    const wordCount = getWordCount(mode, customWords);
    return getRandomWords(wordCount);
  }, [mode, customWords]);

  return { getWords };
}
