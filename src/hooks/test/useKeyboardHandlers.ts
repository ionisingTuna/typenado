
import { useCallback } from 'react';

interface UseKeyboardHandlersProps {
  resetState: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

export function useKeyboardHandlers({
  resetState,
  inputRef
}: UseKeyboardHandlersProps) {
  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Escape key to restart test
    if (e.key === 'Escape') {
      resetState();
      e.preventDefault();
    }
    // Tab key to restart test (both after completion and during a test)
    else if (e.key === 'Tab') {
      resetState();
      e.preventDefault();
      // Make sure the input still has focus after resetting
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 0);
    }
  }, [resetState, inputRef]);

  return { handleKeyDown };
}
