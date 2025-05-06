
import React, { useMemo } from 'react';
import { TestResult } from '../types';
import { ChartContainer, ChartLegend } from './ui/chart';

interface StatsHeatmapProps {
  results: TestResult[];
}

const StatsHeatmap: React.FC<StatsHeatmapProps> = ({ results }) => {
  // Calculate days in current month
  const daysInMonth = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    return new Date(year, month + 1, 0).getDate();
  }, []);
  
  // Create a map of tests per day for the current month
  const testsByDay = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    // Initialize an array for all days in month with 0 tests
    const days = Array(daysInMonth).fill(0);
    
    results.forEach(result => {
      const testDate = new Date(result.date);
      if (testDate.getFullYear() === currentYear && testDate.getMonth() === currentMonth) {
        const day = testDate.getDate();
        days[day - 1] += 1;
      }
    });
    
    return days;
  }, [results, daysInMonth]);
  
  // Get max tests in a day for color intensity calculation
  const maxTests = Math.max(...testsByDay, 1);

  // Function to get color intensity based on test count
  const getColorIntensity = (testCount: number) => {
    const intensity = (testCount / maxTests) * 100;
    return intensity === 0 ? 'bg-white' : `bg-black opacity-${Math.max(10, Math.round(intensity))}`;
  };

  const currentMonth = new Date().toLocaleString('default', { month: 'long' });
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full mb-8">
      <h3 className="text-lg font-bold mb-2">Daily Activity ({currentMonth} {currentYear})</h3>
      
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-xs text-center">{day}</div>
        ))}

        {/* Calculate offset for first day of month */}
        {Array.from({ length: new Date(currentYear, new Date().getMonth(), 1).getDay() }).map((_, i) => (
          <div key={`offset-${i}`} className="aspect-square"></div>
        ))}

        {/* Render day cells */}
        {testsByDay.map((testCount, index) => {
          const day = index + 1;
          const isToday = new Date().getDate() === day;
          
          return (
            <div 
              key={day}
              className={`aspect-square border border-gray-200 flex items-center justify-center relative
                ${isToday ? 'border-2 border-black' : ''}
              `}
            >
              <div className={`absolute inset-2 ${getColorIntensity(testCount)}`}></div>
              <span className="text-xs z-10 relative">{day}</span>
              {testCount > 0 && (
                <span className="absolute bottom-0.5 right-0.5 text-[8px] z-10">{testCount}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsHeatmap;
