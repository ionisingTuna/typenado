
import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const LearnMore: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="w-full p-8 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <div className="w-8 h-8 bg-black mr-2"></div>
          <span className="font-bold text-xl">TypeNado</span>
        </Link>
        <Link 
          to="/"
          className="px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
        >
          Get Started
        </Link>
      </header>
      
      {/* Main Content */}
      <main className="flex-grow flex flex-col p-8 md:p-16 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12">About TypeNado</h1>
        
        {/* Mission Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg mb-6">
            TypeNado was created with a simple goal: to help people improve their typing speed and accuracy in a clean, 
            distraction-free environment. We believe that typing is a fundamental skill in today's digital world, 
            and everyone should have access to tools that help them improve.
          </p>
          <p className="text-lg">
            Unlike other typing test applications that are cluttered with advertisements and unnecessary features, 
            TypeNado focuses on what matters most - your typing performance and improvement over time.
          </p>
        </section>
        
        {/* Key Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-2 border-black p-6">
              <h3 className="text-xl font-bold mb-3">Accurate Metrics</h3>
              <p>
                TypeNado provides detailed statistics on your typing speed (WPM), accuracy, and consistency. 
                Our algorithms ensure you get the most accurate assessment of your typing skills.
              </p>
            </div>
            
            <div className="border-2 border-black p-6">
              <h3 className="text-xl font-bold mb-3">Flexible Test Modes</h3>
              <p>
                Choose between time-based tests or word-count tests to match your preferred practice style.
                Customize the difficulty and length to suit your needs.
              </p>
            </div>
            
            <div className="border-2 border-black p-6">
              <h3 className="text-xl font-bold mb-3">Progress Tracking</h3>
              <p>
                Track your improvement over time with detailed historical data and visualizations.
                Set goals and watch as you achieve them.
              </p>
            </div>
            
            <div className="border-2 border-black p-6">
              <h3 className="text-xl font-bold mb-3">Minimalist Design</h3>
              <p>
                Our clean, distraction-free interface helps you focus on typing without unnecessary visual clutter.
                Customize the appearance to match your preferences.
              </p>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">How is WPM calculated?</h3>
              <p>
                Words Per Minute (WPM) is calculated by dividing the number of characters typed (excluding errors) by 5,
                and then dividing by the time taken in minutes. We use the standard definition where one "word" equals five characters.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-2">Can I use TypeNado on mobile devices?</h3>
              <p>
                Yes! TypeNado is fully responsive and works on smartphones and tablets, though we recommend
                using a physical keyboard for the best typing practice experience.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-2">Is my data saved?</h3>
              <p>
                When you create an account, your test results and progress are saved to your profile.
                This allows you to track your improvement over time and access your stats from any device.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-2">How can I improve my typing speed?</h3>
              <p>
                Regular practice is key. We recommend taking at least 2-3 typing tests per day.
                Focus on accuracy first, and speed will naturally follow as you become more confident.
                Make sure to use proper finger positioning on the keyboard.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default LearnMore;
