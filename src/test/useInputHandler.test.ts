import { describe, expect, it, vi } from 'vitest';
import { useInputHandler } from '../hooks/test/useInputHandler';
import { calculateTestResult } from '../utils/testUtils';

// The input handler only uses useCallback. Test its event logic without a DOM.
vi.mock('react', () => ({ useCallback: (fn: unknown) => fn }));

describe('keystroke timings', () => {
  it('records added characters, ignores deletion, and feeds the consistency score', () => {
    let input = '';
    let lastCharTime: number | null = null;
    let times: number[] = [];
    const now = vi.spyOn(Date, 'now');
    function change(value: string, time: number) {
      now.mockReturnValue(time);
      const { handleInputChange } = useInputHandler({
        words: ['typing'], input, wordIndex: 0, startTime: 1000, lastCharTime, isActive: true,
        mode: 'time60', setInput: (next) => { input = next; }, setWordIndex: vi.fn(),
        setCharIndex: vi.fn(), setStartTime: vi.fn(), setLastCharTime: (next) => { lastCharTime = next; },
        setCorrectChars: vi.fn(), setIncorrectChars: vi.fn(), setIsActive: vi.fn(),
        setTimeBetweenKeystrokes: (next) => { times = typeof next === 'function' ? next(times) : next; },
        startTest: vi.fn(), endTest: vi.fn(), scrollToCurrentWord: vi.fn(),
      });
      handleInputChange({ target: { value } } as React.ChangeEvent<HTMLInputElement>);
    }
    try {
      change('t', 1000);
      change('ty', 1100);
      change('t', 1150);
      change('ty', 1300);
      change('typ', 1400);
      change('typi', 1600);
      change('typin', 1700);
      change('typing', 1900);
      expect(times).toEqual([100, 200, 100, 200, 100, 200]);
      expect(calculateTestResult(1000, 61000, 5, 0, 1, 'time60', undefined, undefined, times).consistency).toBe(67);
    } finally {
      now.mockRestore();
    }
  });
});
