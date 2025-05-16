
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartContainer } from '../ui/chart';

interface LiveWpmGraphProps {
  isActive: boolean;
  startTime: number | null;
  liveWpm: number;
}

const LiveWpmGraph: React.FC<LiveWpmGraphProps> = ({ isActive, startTime, liveWpm }) => {
  const [wpmData, setWpmData] = useState<Array<{ time: number; wpm: number }>>([]);
  
  // Update the graph data while the test is active
  useEffect(() => {
    if (!isActive || !startTime) {
      return;
    }
    
    const intervalId = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
      
      // Only add a new data point if WPM changed or every 2 seconds
      const shouldAddPoint = 
        wpmData.length === 0 || 
        wpmData[wpmData.length - 1].wpm !== liveWpm ||
        elapsedSeconds % 2 === 0;
        
      if (shouldAddPoint) {
        setWpmData(prev => [
          ...prev, 
          { time: elapsedSeconds, wpm: liveWpm }
        ]);
      }
    }, 1000);
    
    return () => clearInterval(intervalId);
  }, [isActive, startTime, liveWpm, wpmData]);
  
  // Reset data when test is reset
  useEffect(() => {
    if (!isActive && !startTime) {
      setWpmData([]);
    }
  }, [isActive, startTime]);
  
  // Don't render anything if no data yet
  if (wpmData.length < 2) {
    return null;
  }

  return (
    <div className="w-full h-36 mb-4 mt-2 border-2 border-black p-2 bg-white/95">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={wpmData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="time" 
            label={{ value: 'Seconds', position: 'insideBottomRight', offset: -5 }}
            domain={['dataMin', 'dataMax']}
            tickFormatter={(value) => `${value}s`}
          />
          <YAxis 
            label={{ value: 'WPM', angle: -90, position: 'insideLeft' }}
            domain={[0, 'dataMax + 10']}
            allowDataOverflow={true}
          />
          <Line 
            type="monotone" 
            dataKey="wpm" 
            stroke="#000" 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LiveWpmGraph;
