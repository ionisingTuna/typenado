
import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { TipPosition } from '../hooks/useOnboarding';
import { ArrowDown, ArrowUp, ArrowLeft, ArrowRight } from 'lucide-react';

interface PointingTipProps {
  title: string;
  description: string;
  isOpen: boolean;
  onNext: () => void;
  onClose: () => void;
  currentStep: number;
  totalSteps: number;
  targetSelector: string | null;
  position: TipPosition;
}

const PointingTip: React.FC<PointingTipProps> = ({
  title,
  description,
  isOpen,
  onNext,
  onClose,
  currentStep,
  totalSteps,
  targetSelector,
  position
}) => {
  const tipRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [arrowPosition, setArrowPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Function to position the tip relative to the target element
    const positionTip = () => {
      if (!targetSelector) {
        // Center in the screen if no target
        setCoords({
          top: window.innerHeight / 2 - 100,
          left: window.innerWidth / 2 - 150
        });
        setIsVisible(true);
        return;
      }

      const targetElement = document.querySelector(targetSelector);
      if (!targetElement || !tipRef.current) {
        // Fall back to center if target not found
        setCoords({
          top: window.innerHeight / 2 - 100,
          left: window.innerWidth / 2 - 150
        });
        setIsVisible(true);
        return;
      }

      const targetRect = targetElement.getBoundingClientRect();
      const tipRect = tipRef.current.getBoundingClientRect();
      const margin = 20;
      
      let top = 0;
      let left = 0;
      
      // Position based on specified position
      switch (position) {
        case 'top':
          top = targetRect.top - tipRect.height - margin;
          left = targetRect.left + targetRect.width / 2 - tipRect.width / 2;
          setArrowPosition({ top: tipRect.height, left: tipRect.width / 2 });
          break;
        case 'bottom':
          top = targetRect.bottom + margin;
          left = targetRect.left + targetRect.width / 2 - tipRect.width / 2;
          setArrowPosition({ top: -10, left: tipRect.width / 2 });
          break;
        case 'left':
          top = targetRect.top + targetRect.height / 2 - tipRect.height / 2;
          left = targetRect.left - tipRect.width - margin;
          setArrowPosition({ top: tipRect.height / 2, left: tipRect.width });
          break;
        case 'right':
          top = targetRect.top + targetRect.height / 2 - tipRect.height / 2;
          left = targetRect.right + margin;
          setArrowPosition({ top: tipRect.height / 2, left: -10 });
          break;
        default:
          // Center fallback
          top = window.innerHeight / 2 - tipRect.height / 2;
          left = window.innerWidth / 2 - tipRect.width / 2;
      }
      
      // Ensure the tip stays within viewport bounds
      if (left < 20) left = 20;
      if (left + tipRect.width > window.innerWidth - 20) 
        left = window.innerWidth - tipRect.width - 20;
      
      if (top < 20) top = 20;
      if (top + tipRect.height > window.innerHeight - 20)
        top = window.innerHeight - tipRect.height - 20;
      
      setCoords({ top, left });
      setIsVisible(true);
    };

    // Small delay to ensure the DOM is ready
    const timer = setTimeout(positionTip, 100);

    // Reposition on window resize
    window.addEventListener('resize', positionTip);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', positionTip);
    };
  }, [isOpen, position, targetSelector]);

  if (!isOpen || !isVisible) return null;

  // Helper function to render the appropriate arrow
  const renderArrow = () => {
    if (!targetSelector) return null;
    
    switch (position) {
      case 'top':
        return <ArrowDown className="absolute text-black" style={{ 
          bottom: -16, 
          left: arrowPosition.left - 12
        }} size={24} />;
      case 'bottom':
        return <ArrowUp className="absolute text-black" style={{ 
          top: -16, 
          left: arrowPosition.left - 12
        }} size={24} />;
      case 'left':
        return <ArrowRight className="absolute text-black" style={{ 
          right: -16, 
          top: arrowPosition.top - 12
        }} size={24} />;
      case 'right':
        return <ArrowLeft className="absolute text-black" style={{ 
          left: -16, 
          top: arrowPosition.top - 12
        }} size={24} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Overlay behind tooltip */}
      <div 
        className="fixed inset-0 z-40 bg-black bg-opacity-50"
        onClick={onNext} // Allow clicking anywhere to advance
      />
      
      {/* The tooltip */}
      <div
        ref={tipRef}
        className="fixed z-50 bg-white border-2 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0)] p-5 rounded-md w-[300px]"
        style={{
          top: coords.top,
          left: coords.left
        }}
      >
        {renderArrow()}
        
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm text-black/70 mt-2">{description}</p>
        
        <div className="py-4">
          <div className="flex justify-center space-x-2 mt-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-2 w-8 rounded ${
                  i === currentStep - 1 ? "bg-black" : "bg-gray-300"
                } transition-all duration-300`}
              />
            ))}
          </div>
          <p className="text-center text-sm mt-2 text-gray-500">
            Step {currentStep} of {totalSteps}
          </p>
        </div>
        
        <div className="flex justify-end">
          {currentStep < totalSteps ? (
            <Button onClick={onNext} className="bg-black hover:bg-gray-800 text-white">
              Next Tip
            </Button>
          ) : (
            <Button onClick={onClose} className="bg-black hover:bg-gray-800 text-white">
              Get Started
            </Button>
          )}
        </div>
      </div>
    </>
  );
};

export default PointingTip;
