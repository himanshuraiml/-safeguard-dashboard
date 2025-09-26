import '@testing-library/jest-dom';

// Mock timers for consistent test results
beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2024-01-15 10:00:00'));
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});