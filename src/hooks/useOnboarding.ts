
import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';

export type TipPosition = 'top' | 'bottom' | 'left' | 'right' | 'center';

// Define the onboarding tips with target selectors
const onboardingTips = [
  {
    title: "Welcome to TypeNado",
    description: "This quick tour will help you get familiar with the main features. Let's start!",
    targetSelector: null, // No target for initial welcome
    position: 'center' as TipPosition
  },
  {
    title: "Typing Area",
    description: "This is where you'll type. The text will appear here, and you'll need to type it as quickly and accurately as possible.",
    targetSelector: ".words-display", // Target the typing area
    position: 'bottom' as TipPosition
  },
  {
    title: "Stats Display",
    description: "Your typing statistics are shown here. Track your WPM (Words Per Minute), accuracy, and consistency in real-time.",
    targetSelector: ".test-stats", // Target the stats area
    position: 'top' as TipPosition
  },
  {
    title: "Test Controls",
    description: "Access test controls here. You can change the test mode, restart the test, or adjust other settings.",
    targetSelector: ".test-shortcuts", // Target the test controls
    position: 'top' as TipPosition
  },
  {
    title: "Start Typing!",
    description: "You're all set! Just start typing when you're ready, and the timer will begin automatically.",
    targetSelector: ".words-display", // Point back to typing area
    position: 'bottom' as TipPosition
  }
];

export interface OnboardingTip {
  title: string;
  description: string;
  targetSelector: string | null;
  position: TipPosition;
}

export const useOnboarding = () => {
  // Track whether this user has completed onboarding
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useLocalStorage<boolean>('hasCompletedOnboarding', false);
  
  // Track current state
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  // Initialize onboarding if needed
  useEffect(() => {
    // Only show onboarding for new users
    const shouldShowOnboarding = !hasCompletedOnboarding;
    
    if (shouldShowOnboarding) {
      // Small delay to ensure UI is ready
      const timer = setTimeout(() => {
        setIsOnboarding(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [hasCompletedOnboarding]);
  
  const nextStep = () => {
    if (currentStep < onboardingTips.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      completeOnboarding();
    }
  };
  
  const completeOnboarding = () => {
    setIsOnboarding(false);
    setHasCompletedOnboarding(true);
  };
  
  return {
    isOnboarding,
    currentStep,
    totalSteps: onboardingTips.length,
    currentTip: onboardingTips[currentStep - 1],
    nextStep,
    completeOnboarding
  };
};
