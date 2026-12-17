import { describe, expect, test, vi, afterEach } from "vitest";
import {
  getTestDuration,
  getWordCount,
  calculateLiveMetrics,
  calculateTestResult,
  isTimeBasedTest,
} from "@/utils/testUtils";
import { getRandomWords, wordList } from "@/data/wordList";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getTestDuration", () => {
  test("maps time modes to their durations", () => {
    expect(getTestDuration("time15")).toBe(15);
    expect(getTestDuration("time30")).toBe(30);
    expect(getTestDuration("time60")).toBe(60);
  });

  test("custom mode uses the custom time, defaulting to 30", () => {
    expect(getTestDuration("custom", 45)).toBe(45);
    expect(getTestDuration("custom")).toBe(30);
  });

  test("word-count modes have no duration", () => {
    expect(getTestDuration("words25")).toBeNull();
  });
});

describe("getWordCount", () => {
  test("maps word modes to their counts", () => {
    expect(getWordCount("words25")).toBe(25);
    expect(getWordCount("words50")).toBe(50);
    expect(getWordCount("words100")).toBe(100);
  });

  test("custom mode uses the custom count, defaulting to 50", () => {
    expect(getWordCount("custom", 75)).toBe(75);
    expect(getWordCount("custom")).toBe(50);
  });

  test("time-based tests load extra words", () => {
    expect(getWordCount("time30")).toBe(200);
  });
});

describe("calculateLiveMetrics", () => {
  test("returns zeros before the test starts", () => {
    expect(calculateLiveMetrics(null, 10, 2)).toEqual({ wpm: 0, accuracy: 100 });
  });

  test("returns zeros in the first second", () => {
    const now = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(now + 500);
    expect(calculateLiveMetrics(now, 100, 0)).toEqual({ wpm: 0, accuracy: 100 });
  });

  test("computes net WPM from correct characters", () => {
    const start = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(start + 60_000); // one minute
    // 250 correct chars in a minute = 50 WPM
    expect(calculateLiveMetrics(start, 250, 0)).toEqual({ wpm: 50, accuracy: 100 });
  });

  test("accuracy reflects incorrect characters", () => {
    const start = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(start + 60_000);
    const { accuracy } = calculateLiveMetrics(start, 80, 20);
    expect(accuracy).toBe(80);
  });
});

describe("calculateTestResult", () => {
  test("computes wpm, raw wpm and accuracy over the test duration", () => {
    const start = 1_000_000;
    const end = start + 30_000; // 30 seconds
    const result = calculateTestResult(start, end, 125, 25, 0, "time30");
    expect(result.wpm).toBe(50); // (125/5) per 0.5 min
    expect(result.rawWpm).toBe(60);
    expect(result.accuracy).toBe(83);
    expect(result.duration).toBe(30);
    expect(result.charsTyped).toBe(150);
  });

  test("no keystrokes means 0 wpm and 100% accuracy", () => {
    const start = 1_000_000;
    const result = calculateTestResult(start, start + 15_000, 0, 0, 0, "time15");
    expect(result.wpm).toBe(0);
    expect(result.accuracy).toBe(100);
  });

  test("word-count tests record the word count as duration", () => {
    const result = calculateTestResult(1_000_000, 1_060_000, 125, 0, 25, "words25");
    expect(result.duration).toBe(25);
  });

  test("perfectly even keystrokes give 100% consistency", () => {
    const even = Array(20).fill(100);
    const result = calculateTestResult(1_000_000, 1_060_000, 250, 0, 0, "time60", undefined, undefined, even);
    expect(result.consistency).toBe(100);
  });

  test("wildly uneven keystrokes lower consistency", () => {
    const uneven = [10, 500, 20, 800, 15, 600, 25, 700, 30, 550, 40, 500];
    const result = calculateTestResult(1_000_000, 1_060_000, 250, 0, 0, "time60", undefined, undefined, uneven);
    expect(result.consistency).toBeLessThan(60);
  });
});

describe("isTimeBasedTest", () => {
  test("classifies modes correctly", () => {
    expect(isTimeBasedTest("time15")).toBe(true);
    expect(isTimeBasedTest("custom")).toBe(true);
    expect(isTimeBasedTest("words25")).toBe(false);
    expect(isTimeBasedTest("words100")).toBe(false);
  });
});

describe("getRandomWords", () => {
  test("returns the requested number of words from the list", () => {
    const words = getRandomWords(50);
    expect(words).toHaveLength(50);
    for (const w of words) {
      expect(wordList).toContain(w);
    }
  });

  test("returns an empty array for zero", () => {
    expect(getRandomWords(0)).toEqual([]);
  });
});
