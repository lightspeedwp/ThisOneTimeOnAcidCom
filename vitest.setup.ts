import { vi, afterEach } from 'vitest';

// Provide jest-compatible global for backward compatibility with existing tests
globalThis.jest = {
  mock: vi.mock,
  unmock: vi.unmock,
  spyOn: vi.spyOn,
  fn: vi.fn,
  clearAllMocks: vi.clearAllMocks,
  resetAllMocks: vi.resetAllMocks,
  restoreAllMocks: vi.restoreAllMocks,
  mocked: vi.mocked,
} as any;

// Auto-restore mocks between tests
afterEach(() => {
  vi.clearAllMocks();
});
