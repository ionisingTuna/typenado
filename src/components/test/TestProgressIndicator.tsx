
import React from 'react';
import { Timer, ArrowRight } from 'lucide-react';
import { Progress } from '../ui/progress';
import { TestMode } from '../../types';
import { getTestDuration, getWordCount, isTimeBasedTest } from '../../utils/testUtils';

interface TestProgressIndicatorProps {
  mode: TestMode;
  isActive: boolean;
  startTime: number | null;
  timeLeft: number | null;
  wordIndex: number;
  customTime?: number;
  customWords?: number;
  liveWpm: number;
  liveAccuracy: number;
}

const TestProgressIndicator: React.FC<TestProgressIndicatorProps> = ({
  mode,
  isActive,
  startTime,
  timeLeft,
  wordIndex,
  customTime,
  customWords,
  liveWpm,
  liveAccuracy
}) => {
  // Render the timer/counter
  const renderTestProgress = () => {
    if (!isActive && !startTime) {
      // Test hasn't started
      return <div className="text-black text-xl">Start typing to begin</div>;
    }
    
    if (isTimeBasedTest(mode)) {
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
          <span>{wordIndex}/{getWordCount(mode, customWords)} words</span>
        </div>
      );
    }
  };

  // Calculate progress percentage
  const calculateProgress = (): number => {
    if (!isActive && !startTime) {
      return 0;
    }
    
    if (isTimeBasedTest(mode)) {
      // Time-based test - invert the percentage so it decreases as time passes
      const duration = getTestDuration(mode, customTime) || 0;
      return timeLeft !== null ? 100 - ((timeLeft / duration) * 100) : 0;
    } else {
      // Word-based test
      const wordCount = getWordCount(mode, customWords);
      return (wordIndex / wordCount) * 100;
    }
  };

  const progress = calculateProgress();
  const progressColor = getProgressColor(progress);

  return (
    <>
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
      
      <div className="w-full mb-6 relative">
        <Progress 
          value={progress} 
          className="h-3 mb-1" 
          style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
        />
        <div className="absolute top-0 left-0 h-3 bg-black transition-all duration-300" 
            style={{ width: `${progress}%`, opacity: isActive ? 1 : 0.3 }}>
        </div>
        <div className="flex justify-between text-xs text-black opacity-70 mt-1">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
    </>
  );
};

// Helper function to get dynamic color based on progress
const getProgressColor = (progress: number): string => {
  // For black and white theme, we'll just return black with varying opacity
  return `rgba(0, 0, 0, ${Math.min(0.3 + (progress / 100) * 0.7, 1)})`;
};

export default TestProgressIndicator;
