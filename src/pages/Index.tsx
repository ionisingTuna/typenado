
import React, { useState } from 'react';
import Header from '../components/Header';
import TestArea from '../components/TestArea';
import TestResults from '../components/TestResults';
import Footer from '../components/Footer';
import PointingTip from '../components/PointingTip';
import { useOnboarding } from '../hooks/useOnboarding';
import { TestResult } from '../types';

const Index: React.FC = () => {
  const { 
    isOnboarding, 
    currentStep, 
    totalSteps, 
    currentTip, 
    nextStep, 
    completeOnboarding 
  } = useOnboarding();
  
  const [result, setResult] = useState<TestResult | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        {result ? (
          <TestResults result={result} onRestart={() => setResult(null)} />
        ) : (
          <TestArea mode="time60" onTestComplete={setResult} />
        )}
      </main>
      <Footer />

      {/* Onboarding pointing tip */}
      {!result && isOnboarding && currentTip && (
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
