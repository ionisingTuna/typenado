
import React, { useMemo } from 'react';
import { TestResult } from '../types';
import { ChartContainer } from './ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartLine } from 'lucide-react';

interface StatsGraphProps {
  results: TestResult[];
}

const StatsGraph: React.FC<StatsGraphProps> = ({ results }) => {
  // Calculate average WPM per day for the last 30 days
  const dailyAverages = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);
    
    // Group tests by day and calculate averages
    const testsByDay: Record<string, { date: string, totalWpm: number, count: number }> = {};
    
    results.forEach(result => {
      const testDate = new Date(result.date);
      
      if (testDate >= thirtyDaysAgo) {
        const dateStr = testDate.toISOString().split('T')[0]; // YYYY-MM-DD format
        
        if (!testsByDay[dateStr]) {
          testsByDay[dateStr] = {
            date: dateStr,
            totalWpm: 0,
            count: 0
          };
        }
        
        testsByDay[dateStr].totalWpm += result.wpm;
        testsByDay[dateStr].count += 1;
      }
    });
    
    // Convert to array and calculate averages
    return Object.values(testsByDay)
      .map(day => ({
        date: new Date(day.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        avgWpm: Math.round(day.totalWpm / day.count)
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [results]);

  if (dailyAverages.length === 0) {
    return (
      <div className="w-full mb-8">
        <h3 className="text-lg font-bold mb-2">WPM Progress</h3>
        <div className="border-2 border-black p-8 text-center">No data available for the last 30 days</div>
      </div>
    );
  }

  return (
    <div className="w-full mb-8">
      <h3 className="text-lg font-bold mb-2 flex items-center">
        <ChartLine className="mr-2" /> WPM Progress (30 Days)
      </h3>
      
      <div className="border-2 border-black p-4">
        <div className="w-full aspect-[2/1] h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={dailyAverages}
              margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid stroke="#f5f5f5" strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'black' }}
                axisLine={{ stroke: 'black' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }} 
                tickLine={{ stroke: 'black' }}
                axisLine={{ stroke: 'black' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '2px solid black',
                  borderRadius: '0'
                }}
              />
              <Line
                type="monotone"
                dataKey="avgWpm"
                stroke="black"
                strokeWidth={2}
                dot={{ stroke: 'black', strokeWidth: 2, fill: 'white', r: 4 }}
                activeDot={{ stroke: 'black', strokeWidth: 2, fill: 'white', r: 6 }}
                name="Average WPM"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsGraph;
