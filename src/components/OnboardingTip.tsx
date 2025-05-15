
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface OnboardingTipProps {
  title: string;
  description: string;
  isOpen: boolean;
  onNext: () => void;
  onClose: () => void;
  currentStep: number;
  totalSteps: number;
}

const OnboardingTip: React.FC<OnboardingTipProps> = ({
  title,
  description,
  isOpen,
  onNext,
  onClose,
  currentStep,
  totalSteps,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md bg-white border-2 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0)] z-50">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
          <DialogDescription className="text-sm text-black/70">
            {description}
          </DialogDescription>
        </DialogHeader>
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
        <DialogFooter>
          {currentStep < totalSteps ? (
            <Button onClick={onNext} className="bg-black hover:bg-gray-800 text-white">
              Next Tip
            </Button>
          ) : (
            <Button onClick={onClose} className="bg-black hover:bg-gray-800 text-white">
              Get Started
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OnboardingTip;
