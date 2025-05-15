
import { useCallback, useEffect } from 'react';

interface UseFocusManagementProps {
  isActive: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
}

export function useFocusManagement({
  isActive,
  inputRef
}: UseFocusManagementProps) {
  // Focus input on test area click
  const handleTestAreaClick = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);
  
  // Add a global click handler to check and recover focus if needed
  useEffect(() => {
    // Recovery function to check if test is active but input is not focused
    const checkAndRecoverFocus = () => {
      if (isActive && inputRef.current && document.activeElement !== inputRef.current) {
        inputRef.current.focus();
        console.log('TypeNado: Recovered input focus');
      }
    };
    
    // Listen for clicks anywhere in the document
    document.addEventListener('click', checkAndRecoverFocus);
    
    // Also set up a periodic check every 3 seconds to recover focus if lost
    const intervalId = setInterval(checkAndRecoverFocus, 3000);
    
    return () => {
      document.removeEventListener('click', checkAndRecoverFocus);
      clearInterval(intervalId);
    };
  }, [isActive, inputRef]);

  return { handleTestAreaClick };
}
