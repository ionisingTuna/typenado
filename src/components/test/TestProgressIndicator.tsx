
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

  // Render progress based on test mode
  const renderProgressBar = () => {
    if (!isActive && !startTime) {
      return <Progress value={0} className="mt-4" />;
    }
    
    if (isTimeBasedTest(mode)) {
      // Time-based test
      const duration = getTestDuration(mode, customTime) || 0;
      const progress = timeLeft !== null ? (timeLeft / duration) * 100 : 100;
      return <Progress value={progress} className="mt-4" />;
    } else {
      // Word-based test
      const wordCount = getWordCount(mode, customWords);
      const progress = (wordIndex / wordCount) * 100;
      return <Progress value={progress} className="mt-4" />;
    }
  };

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
      
      {renderProgressBar()}
    </>
  );
};

export default TestProgressIndicator;
