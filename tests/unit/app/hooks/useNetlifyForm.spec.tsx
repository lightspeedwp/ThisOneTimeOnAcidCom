import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useNetlifyForm } from '@/app/hooks/useNetlifyForm';

// Mock the transport layer
vi.mock('@/app/utils/netlifyForms', () => ({
  submitNetlifyForm: vi.fn(),
}));

import { submitNetlifyForm } from '@/app/utils/netlifyForms';

describe('useNetlifyForm', () => {
  let mockForm: HTMLFormElement;
  let mockSubmitNetlifyForm: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockForm = document.createElement('form');
    mockForm.innerHTML = `
      <input type="email" name="email" value="test@example.com" />
      <textarea name="message">Test message</textarea>
      <button type="submit">Submit</button>
    `;
    document.body.appendChild(mockForm);

    mockSubmitNetlifyForm = submitNetlifyForm as unknown as ReturnType<typeof vi.fn>;
    mockSubmitNetlifyForm.mockClear();
  });

  afterEach(() => {
    document.body.removeChild(mockForm);
  });

  describe('initial state', () => {
    it('starts in idle state', () => {
      const { result } = renderHook(() => useNetlifyForm('test-form'));

      expect(result.current.state).toBe('idle');
      expect(result.current.error).toBeUndefined();
    });

    it('provides submit and reset functions', () => {
      const { result } = renderHook(() => useNetlifyForm('test-form'));

      expect(typeof result.current.submit).toBe('function');
      expect(typeof result.current.reset).toBe('function');
    });
  });

  describe('successful submission', () => {
    it('transitions to success state on successful submission', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('success');
      expect(result.current.error).toBeUndefined();
    });

    it('fires onSuccess callback on successful submission', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });
      const onSuccess = vi.fn();

      const { result } = renderHook(() => useNetlifyForm('test-form', onSuccess));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    it('callback is not duplicated on multiple success submissions', async () => {
      mockSubmitNetlifyForm.mockResolvedValue({ success: true });
      const onSuccess = vi.fn();

      const { result } = renderHook(() => useNetlifyForm('test-form', onSuccess));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(onSuccess).toHaveBeenCalledTimes(1);

      // Reset and submit again
      act(() => {
        result.current.reset();
      });

      await act(async () => {
        await result.current.submit(mockForm);
      });

      // Second success should fire callback again (new submission)
      expect(onSuccess).toHaveBeenCalledTimes(2);
    });

    it('passes formName to submitNetlifyForm', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('contact-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(mockSubmitNetlifyForm).toHaveBeenCalledWith(mockForm, 'contact-form');
    });
  });

  describe('error handling', () => {
    it('transitions to error state on submission failure', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({
        success: false,
        error: 'Network error',
      });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('error');
      expect(result.current.error).toBe('Network error');
    });

    it('fires onError callback with error message', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({
        success: false,
        error: 'Server error',
      });
      const onError = vi.fn();

      const { result } = renderHook(() =>
        useNetlifyForm('test-form', undefined, onError)
      );

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(onError).toHaveBeenCalledWith('Server error');
    });

    it('handles unexpected errors from transport layer', async () => {
      const error = new Error('Unexpected error');
      mockSubmitNetlifyForm.mockRejectedValueOnce(error);
      const onError = vi.fn();

      const { result } = renderHook(() =>
        useNetlifyForm('test-form', undefined, onError)
      );

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('error');
      expect(result.current.error).toBe('Unexpected error');
      expect(onError).toHaveBeenCalledWith('Unexpected error');
    });

    it('retains field values on error', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({
        success: false,
        error: 'Validation error',
      });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      // Form fields should still have their original values
      const emailInput = mockForm.querySelector(
        'input[name="email"]'
      ) as HTMLInputElement;
      expect(emailInput.value).toBe('test@example.com');
    });
  });

  describe('duplicate submission prevention', () => {
    it('prevents submission while pending', async () => {
      mockSubmitNetlifyForm.mockImplementationOnce(() => {
        return new Promise(() => {}); // Never resolves
      });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      // First submission
      act(() => {
        result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('pending');

      // Second submission attempt
      await act(async () => {
        await result.current.submit(mockForm);
      });

      // submitNetlifyForm should only be called once
      expect(mockSubmitNetlifyForm).toHaveBeenCalledTimes(1);
    });

    it('transitions through idle → pending → success', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      expect(result.current.state).toBe('idle');

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('success');
    });
  });

  describe('reset functionality', () => {
    it('resets state to idle', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('success');

      act(() => {
        result.current.reset();
      });

      expect(result.current.state).toBe('idle');
      expect(result.current.error).toBeUndefined();
    });

    it('clears error message on reset', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({
        success: false,
        error: 'Test error',
      });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.error).toBe('Test error');

      act(() => {
        result.current.reset();
      });

      expect(result.current.error).toBeUndefined();
    });

    it('allows retry after error', async () => {
      mockSubmitNetlifyForm
        .mockResolvedValueOnce({
          success: false,
          error: 'First error',
        })
        .mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      // First submission - fails
      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('error');

      // Reset
      act(() => {
        result.current.reset();
      });

      expect(result.current.state).toBe('idle');

      // Retry - succeeds
      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('success');
    });
  });

  describe('cleanup', () => {
    it('handles unmount cleanup without errors', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result, unmount } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      // Unmount should not throw
      expect(() => unmount()).not.toThrow();
    });
  });

  describe('callback firing', () => {
    it('fires onError and then onSuccess on retry', async () => {
      mockSubmitNetlifyForm
        .mockResolvedValueOnce({
          success: false,
          error: 'First error',
        })
        .mockResolvedValueOnce({ success: true });

      const onSuccess = vi.fn();
      const onError = vi.fn();

      const { result } = renderHook(() =>
        useNetlifyForm('test-form', onSuccess, onError)
      );

      // First submission - error
      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(onError).toHaveBeenCalledWith('First error');
      expect(onSuccess).not.toHaveBeenCalled();

      // Reset and retry - success
      act(() => {
        result.current.reset();
      });

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(onSuccess).toHaveBeenCalledTimes(1);
    });
  });

  describe('edge cases', () => {
    it('handles null onSuccess and onError callbacks', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.state).toBe('success');
    });

    it('handles rapid successive resets', async () => {
      mockSubmitNetlifyForm.mockResolvedValueOnce({ success: true });

      const { result } = renderHook(() => useNetlifyForm('test-form'));

      await act(async () => {
        await result.current.submit(mockForm);
      });

      act(() => {
        result.current.reset();
        result.current.reset();
        result.current.reset();
      });

      expect(result.current.state).toBe('idle');
    });

    it('handles Error object in catch block', async () => {
      mockSubmitNetlifyForm.mockRejectedValueOnce(
        new Error('Custom error message')
      );
      const onError = vi.fn();

      const { result } = renderHook(() =>
        useNetlifyForm('test-form', undefined, onError)
      );

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.error).toBe('Custom error message');
      expect(onError).toHaveBeenCalledWith('Custom error message');
    });

    it('handles non-Error thrown value', async () => {
      mockSubmitNetlifyForm.mockRejectedValueOnce('String error');
      const onError = vi.fn();

      const { result } = renderHook(() =>
        useNetlifyForm('test-form', undefined, onError)
      );

      await act(async () => {
        await result.current.submit(mockForm);
      });

      expect(result.current.error).toBe('Unknown error');
      expect(onError).toHaveBeenCalledWith('Unknown error');
    });
  });
});
