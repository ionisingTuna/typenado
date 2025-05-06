
import React, { useState } from 'react';
import { TestResult } from '../types';
import StatsHeatmap from './StatsHeatmap';
import StatsGraph from './StatsGraph';
import { ChartBar, CalendarDays, Trash2 } from 'lucide-react';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from './ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './ui/table';

interface StatsProps {
  results: TestResult[];
  onDeleteResult?: (date: string) => void;
}

const Stats: React.FC<StatsProps> = ({ results, onDeleteResult }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 10;
  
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
  
  // Sort results by date (newest first)
  const sortedResults = [...results].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  // Get current page data
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = sortedResults.slice(indexOfFirstResult, indexOfLastResult);
  
  // Calculate total pages
  const totalPages = Math.ceil(sortedResults.length / resultsPerPage);
  
  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  
  const handleDeleteResult = (date: string) => {
    if (onDeleteResult) {
      onDeleteResult(date);
    }
  };
  
  const formatMode = (mode: string, duration: number) => {
    if (mode.startsWith('time')) {
      return `${duration}s`;
    } else if (mode.startsWith('words')) {
      return `${duration} words`;
    }
    return mode;
  };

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
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border-2 border-black p-4">
          <div className="flex items-center mb-4">
            <CalendarDays className="mr-2" />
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
        <h3 className="text-lg font-bold mb-4">All Test Results</h3>
        <Table>
          <TableHeader>
            <TableRow className="bg-black">
              <TableHead className="text-white">Date</TableHead>
              <TableHead className="text-white text-right">WPM</TableHead>
              <TableHead className="text-white text-right">Accuracy</TableHead>
              <TableHead className="text-white text-right">Raw</TableHead>
              <TableHead className="text-white text-right">Consistency</TableHead>
              <TableHead className="text-white">Mode</TableHead>
              {onDeleteResult && (
                <TableHead className="text-white w-10"></TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentResults.map((result, index) => (
              <TableRow key={result.date} className={index % 2 === 0 ? 'bg-white' : ''}>
                <TableCell>
                  {new Date(result.date).toLocaleDateString()} {new Date(result.date).toLocaleTimeString()}
                </TableCell>
                <TableCell className="text-right">{result.wpm}</TableCell>
                <TableCell className="text-right">{result.accuracy}%</TableCell>
                <TableCell className="text-right">{result.rawWpm}</TableCell>
                <TableCell className="text-right">{result.consistency}%</TableCell>
                <TableCell>
                  {formatMode(result.mode, result.duration)}
                </TableCell>
                {onDeleteResult && (
                  <TableCell>
                    <button 
                      onClick={() => handleDeleteResult(result.date)}
                      className="p-1 hover:bg-gray-100"
                      aria-label="Delete result"
                    >
                      <Trash2 size={16} />
                    </button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {totalPages > 1 && (
          <Pagination className="mt-4">
            <PaginationContent>
              {currentPage > 1 && (
                <PaginationItem>
                  <PaginationPrevious onClick={() => paginate(currentPage - 1)} />
                </PaginationItem>
              )}
              
              {Array.from({ length: totalPages }, (_, i) => (
                <PaginationItem key={i + 1}>
                  <PaginationLink 
                    isActive={currentPage === i + 1}
                    onClick={() => paginate(i + 1)}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              
              {currentPage < totalPages && (
                <PaginationItem>
                  <PaginationNext onClick={() => paginate(currentPage + 1)} />
                </PaginationItem>
              )}
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </div>
  );
};

export default Stats;
