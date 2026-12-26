import { useCallback } from 'react';

export function useFocusManagement(inputRef: React.RefObject<HTMLInputElement>) {
  const handleTestAreaClick = useCallback(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  return { handleTestAreaClick };
}
