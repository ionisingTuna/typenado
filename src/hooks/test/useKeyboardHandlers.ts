import { useCallback } from 'react';

export function useKeyboardHandlers({ resetState }: { resetState: () => void }) {
  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      resetState();
    }
  }, [resetState]);

  return { handleKeyDown };
}
