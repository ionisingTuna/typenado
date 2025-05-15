
import React, { useState } from 'react';
import Header from '../components/Header';
import TestArea from '../components/TestArea';
import Footer from '../components/Footer';
import PointingTip from '../components/PointingTip';
import { useOnboarding } from '../hooks/useOnboarding';
import { TestMode, TestResult } from '../types';

const Index: React.FC = () => {
  const { 
    isOnboarding, 
    currentStep, 
    totalSteps, 
    currentTip, 
    nextStep, 
    completeOnboarding 
  } = useOnboarding();
  
  // Default test mode
  const [testMode, setTestMode] = useState<TestMode>('time60');
  
  // Handle test completion
  const handleTestComplete = (result: TestResult) => {
    console.log('Test completed!', result);
    // We could store this in state, save to localStorage, or send to a backend
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <TestArea 
          mode={testMode} 
          onTestComplete={handleTestComplete}
        />
      </main>
      <Footer />

      {/* Onboarding pointing tip */}
      {isOnboarding && currentTip && (
        <PointingTip
          title={currentTip.title}
          description={currentTip.description}
          isOpen={isOnboarding}
          onNext={nextStep}
          onClose={completeOnboarding}
          currentStep={currentStep}
          totalSteps={totalSteps}
          targetSelector={currentTip.targetSelector}
          position={currentTip.position}
        />
      )}
    </div>
  );
};

export default Index;
