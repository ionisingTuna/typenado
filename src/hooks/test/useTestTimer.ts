
import { useState, useEffect, useCallback } from 'react';
import { TestMode } from '../../types';
import { calculateLiveMetrics, getTestDuration, isTimeBasedTest } from '../../utils/testUtils';

interface UseTestTimerProps {
  mode: TestMode;
  customTime?: number;
  isActive: boolean;
  startTime: number | null;
  correctChars: number;
  incorrectChars: number;
  onTestEnd: () => void;
}

interface UseTestTimerReturn {
  timeLeft: number | null;
  liveWpm: number;
  liveAccuracy: number;
}

export function useTestTimer({
  mode,
  customTime,
  isActive,
  startTime,
  correctChars,
  incorrectChars,
  onTestEnd
}: UseTestTimerProps): UseTestTimerReturn {
  const [timeLeft, setTimeLeft] = useState<number | null>(getTestDuration(mode, customTime));
  const [liveWpm, setLiveWpm] = useState<number>(0);
  const [liveAccuracy, setLiveAccuracy] = useState<number>(100);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    
    // If this is a time-based test and it's active
    if (isActive && startTime && isTimeBasedTest(mode)) {
      const duration = getTestDuration(mode, customTime);
      if (duration) {
        interval = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const remaining = Math.max(0, duration - elapsed);
          setTimeLeft(remaining);
          
          // Update live metrics
          const metrics = calculateLiveMetrics(startTime, correctChars, incorrectChars);
          setLiveWpm(metrics.wpm);
          setLiveAccuracy(metrics.accuracy);
          
          if (remaining === 0) {
            onTestEnd();
          }
        }, 100);
      }
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, startTime, mode, customTime, correctChars, incorrectChars, onTestEnd]);

  return {
    timeLeft,
    liveWpm,
    liveAccuracy
  };
}
