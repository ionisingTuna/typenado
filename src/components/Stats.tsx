
import React from 'react';
import { TestResult } from '../types';
import StatsHeatmap from './StatsHeatmap';
import StatsGraph from './StatsGraph';
import { ChartBar, Heatmap } from 'lucide-react';

interface StatsProps {
  results: TestResult[];
}

const Stats: React.FC<StatsProps> = ({ results }) => {
  if (results.length === 0) {
    return null;
  }

  const averageWpm = Math.round(
    results.reduce((sum, result) => sum + result.wpm, 0) / results.length
  );

  const averageAccuracy = Math.round(
    results.reduce((sum, result) => sum + result.accuracy, 0) / results.length
  );

  const bestWpm = Math.max(...results.map(result => result.wpm));
  
  const lastTenResults = [...results]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="w-full max-w-4xl mt-8 grid gap-8">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border-2 border-black p-4">
          <div className="text-xs uppercase mb-1">Avg. WPM</div>
          <div className="text-2xl font-bold">{averageWpm}</div>
        </div>
        
        <div className="bg-white border-2 border-black p-4">
          <div className="text-xs uppercase mb-1">Avg. Accuracy</div>
          <div className="text-2xl font-bold">{averageAccuracy}%</div>
        </div>
        
        <div className="bg-white border-2 border-black p-4">
          <div className="text-xs uppercase mb-1">Best WPM</div>
          <div className="text-2xl font-bold">{bestWpm}</div>
        </div>
      </div>
      
      {/* Add new visualizations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border-2 border-black p-4">
          <div className="flex items-center mb-4">
            <Heatmap className="mr-2" />
            <h3 className="text-lg font-bold">Daily Activity</h3>
          </div>
          <StatsHeatmap results={results} />
        </div>
        
        <div className="border-2 border-black p-4">
          <div className="flex items-center mb-4">
            <ChartBar className="mr-2" />
            <h3 className="text-lg font-bold">Performance Trends</h3>
          </div>
          <StatsGraph results={results} />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <h3 className="text-lg font-bold mb-4">Recent Tests</h3>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-black text-white">
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-right">WPM</th>
              <th className="p-2 text-right">Accuracy</th>
              <th className="p-2 text-right">Raw</th>
              <th className="p-2 text-right">Consistency</th>
              <th className="p-2 text-left">Mode</th>
            </tr>
          </thead>
          <tbody>
            {lastTenResults.map((result, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : ''}>
                <td className="p-2 text-left">
                  {new Date(result.date).toLocaleDateString()} {new Date(result.date).toLocaleTimeString()}
                </td>
                <td className="p-2 text-right">{result.wpm}</td>
                <td className="p-2 text-right">{result.accuracy}%</td>
                <td className="p-2 text-right">{result.rawWpm}</td>
                <td className="p-2 text-right">{result.consistency}%</td>
                <td className="p-2 text-left">
                  {result.mode.startsWith('time') ? `${result.duration}s` : `${result.duration} words`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Stats;
