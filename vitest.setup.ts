import '@testing-library/jest-dom/vitest';
import { vi, afterEach } from 'vitest';

// Auto-restore mocks between tests
afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
});
