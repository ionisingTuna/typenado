
import React from 'react';
import Header from '../components/Header';
import TestArea from '../components/TestArea';
import Footer from '../components/Footer';
import OnboardingTip from '../components/OnboardingTip';
import { useOnboarding } from '../hooks/useOnboarding';

const Index: React.FC = () => {
  const { 
    isOnboarding, 
    currentStep, 
    totalSteps, 
    currentTip, 
    nextStep, 
    completeOnboarding 
  } = useOnboarding();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <TestArea />
      </main>
      <Footer />

      {/* Onboarding tip dialog */}
      {isOnboarding && currentTip && (
        <OnboardingTip
          title={currentTip.title}
          description={currentTip.description}
          isOpen={isOnboarding}
          onNext={nextStep}
          onClose={completeOnboarding}
          currentStep={currentStep}
          totalSteps={totalSteps}
        />
      )}
    </div>
  );
};

export default Index;
