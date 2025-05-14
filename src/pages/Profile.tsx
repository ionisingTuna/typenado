
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Progress } from '../components/ui/progress';
import { ArrowLeft } from 'lucide-react';

const Profile: React.FC = () => {
  const [isPremium, setIsPremium] = useState(false);
  
  const handleSubscribe = () => {
    // This would open Stripe checkout in the real implementation
    // For the mockup, we'll just toggle the premium status
    setIsPremium(!isPremium);
  };
  
  // Mock test results
  const mockResults = [
    { date: '2025-05-14', wpm: 85, accuracy: 98, rawWpm: 87, consistency: 95 },
    { date: '2025-05-12', wpm: 82, accuracy: 97, rawWpm: 85, consistency: 93 },
    { date: '2025-05-10', wpm: 80, accuracy: 95, rawWpm: 84, consistency: 90 },
  ];
  
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Header />
      
      <main className="flex flex-col items-center justify-center flex-grow w-full px-4">
        <div className="w-full max-w-4xl mb-8">
          <Link to="/" className="flex items-center text-sm hover:underline mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to typing test
          </Link>
          
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <div className="border-2 border-black p-6 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gray-300 mb-4"></div>
                <h2 className="text-xl font-bold mb-1">User123</h2>
                <p className="text-sm text-gray-600 mb-4">Joined May 2025</p>
                
                {isPremium ? (
                  <div className="bg-black text-white px-3 py-1 text-sm font-medium mb-4 rounded-full">
                    Premium User ✓
                  </div>
                ) : (
                  <button 
                    onClick={handleSubscribe}
                    className="mode-button mb-4 text-sm"
                  >
                    Subscribe (€1/month)
                  </button>
                )}
                
                <div className="w-full">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Level Progress</span>
                    <span>6/10</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-2/3">
              <div className="border-2 border-black p-6">
                <h2 className="text-xl font-bold mb-4">Stats Overview</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="border border-gray-200 p-3">
                    <div className="text-xs uppercase mb-1">Tests Completed</div>
                    <div className="text-2xl font-bold">142</div>
                  </div>
                  
                  <div className="border border-gray-200 p-3">
                    <div className="text-xs uppercase mb-1">Avg. WPM</div>
                    <div className="text-2xl font-bold">82</div>
                  </div>
                  
                  <div className="border border-gray-200 p-3">
                    <div className="text-xs uppercase mb-1">Best WPM</div>
                    <div className="text-2xl font-bold">95</div>
                  </div>
                  
                  <div className="border border-gray-200 p-3">
                    <div className="text-xs uppercase mb-1">Avg. Accuracy</div>
                    <div className="text-2xl font-bold">97%</div>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold mb-2">Recent Results</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-black text-white">
                        <th className="p-2 text-left">Date</th>
                        <th className="p-2 text-right">WPM</th>
                        <th className="p-2 text-right">Accuracy</th>
                        <th className="p-2 text-right">Raw</th>
                        <th className="p-2 text-right">Consistency</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockResults.map((result, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                          <td className="p-2 border-b border-gray-200">
                            {new Date(result.date).toLocaleDateString()}
                          </td>
                          <td className="p-2 border-b border-gray-200 text-right">{result.wpm}</td>
                          <td className="p-2 border-b border-gray-200 text-right">{result.accuracy}%</td>
                          <td className="p-2 border-b border-gray-200 text-right">{result.rawWpm}</td>
                          <td className="p-2 border-b border-gray-200 text-right">{result.consistency}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-4 text-center">
                  <Link to="/profile/full-stats" className="text-sm hover:underline">
                    View all test results →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Profile;
