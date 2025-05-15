
import React from 'react';
import { useNavigate } from 'react-router-dom';
import LoginButton from '../components/LoginButton';
import Footer from '../components/Footer';

const Landing: React.FC = () => {
  const navigate = useNavigate();
  
  const handleGetStarted = () => {
    navigate('/app');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="w-full p-8 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-black mr-2"></div>
          <span className="font-bold text-xl">TypeNado</span>
        </div>
        <LoginButton isLandingPage={true} />
      </header>
      
      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">Improve Your Typing Speed</h1>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            TypeNado is a minimalist typing test application designed to help you measure and improve your typing speed and accuracy.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={handleGetStarted}
              className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-lg"
            >
              Get Started
            </button>
            <button 
              onClick={() => window.open('#', '_blank')}
              className="px-6 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors text-lg"
            >
              Learn More
            </button>
          </div>
        </div>
      </main>
      
      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-2 border-black p-6">
              <div className="w-12 h-12 bg-black mb-4"></div>
              <h3 className="text-xl font-bold mb-2">Accurate Metrics</h3>
              <p>Track your WPM, accuracy, and consistency to improve your typing skills.</p>
            </div>
            
            <div className="border-2 border-black p-6">
              <div className="w-12 h-12 bg-black mb-4"></div>
              <h3 className="text-xl font-bold mb-2">Multiple Test Modes</h3>
              <p>Practice with time-based or word-count-based tests to suit your preference.</p>
            </div>
            
            <div className="border-2 border-black p-6">
              <div className="w-12 h-12 bg-black mb-4"></div>
              <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
              <p>Track your progress over time with detailed statistics and visualizations.</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Landing;
