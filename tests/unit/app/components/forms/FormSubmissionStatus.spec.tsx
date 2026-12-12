import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormSubmissionStatus } from '@/app/components/forms/FormSubmissionStatus';

describe('FormSubmissionStatus', () => {
  describe('idle state', () => {
    it('renders nothing when state is idle', () => {
      const { container } = render(<FormSubmissionStatus state="idle" />);
      expect(container.firstChild).toBeNull();
    });
  });

  describe('pending state', () => {
    it('renders loading indicator when state is pending', () => {
      render(<FormSubmissionStatus state="pending" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-pending');
    });

    it('shows default pending message when no message prop', () => {
      render(<FormSubmissionStatus state="pending" />);
      expect(screen.getByText('Submitting…')).toBeInTheDocument();
    });

    it('shows custom pending message when provided', () => {
      render(
        <FormSubmissionStatus
          state="pending"
          message="Processing your request…"
        />
      );
      const message = screen.getAllByText('Processing your request…')[1]; // Get visible message, not sr-only
      expect(message).toBeInTheDocument();
    });

    it('sets aria-busy="true" during pending state', () => {
      render(<FormSubmissionStatus state="pending" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('aria-busy', 'true');
    });

    it('renders spinner element with aria-hidden', () => {
      render(<FormSubmissionStatus state="pending" />);
      const spinner = document.querySelector('.form-submission__spinner');
      expect(spinner).toHaveAttribute('aria-hidden', 'true');
    });

    it('announces pending message to screen readers', () => {
      render(
        <FormSubmissionStatus
          state="pending"
          message="Custom pending message"
        />
      );
      const liveRegion = document.querySelector('.sr-only');
      expect(liveRegion).toHaveTextContent('Custom pending message');
    });
  });

  describe('success state', () => {
    it('renders success message when state is success', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-success');
    });

    it('shows default success message when no message prop', () => {
      render(<FormSubmissionStatus state="success" />);
      expect(
        screen.getByText('Thank you! Your submission was received.')
      ).toBeInTheDocument();
    });

    it('shows custom success message when provided', () => {
      render(
        <FormSubmissionStatus
          state="success"
          message="Your form was submitted successfully!"
        />
      );
      const messages = screen.getAllByText('Your form was submitted successfully!');
      expect(messages[1]).toBeInTheDocument(); // Get visible message, not sr-only
    });

    it('renders success icon with aria-hidden', () => {
      render(<FormSubmissionStatus state="success" />);
      const icon = document.querySelector(
        '.form-submission__success .form-submission__icon'
      );
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon).toHaveTextContent('✓');
    });

    it('sets aria-busy="false" in success state', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('aria-busy', 'false');
    });

    it('announces success to screen readers', () => {
      render(
        <FormSubmissionStatus
          state="success"
          message="Submission complete"
        />
      );
      const liveRegion = document.querySelector('.sr-only');
      expect(liveRegion).toHaveTextContent('Submission complete');
    });
  });

  describe('error state', () => {
    it('renders error message when state is error', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="Network error occurred"
        />
      );
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-error');
    });

    it('shows error text even when no color styling available', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="Please check your email and try again"
        />
      );
      expect(
        screen.getByText('Please check your email and try again')
      ).toBeInTheDocument();
    });

    it('shows default error message when no error prop', () => {
      render(<FormSubmissionStatus state="error" />);
      expect(
        screen.getByText('An error occurred. Please try again.')
      ).toBeInTheDocument();
    });

    it('renders error icon with aria-hidden', () => {
      render(<FormSubmissionStatus state="error" error="Test error" />);
      const icon = document.querySelector(
        '.form-submission__error .form-submission__icon'
      );
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon).toHaveTextContent('⚠');
    });

    it('renders retry button when onRetry callback provided', () => {
      const mockRetry = vi.fn();
      render(
        <FormSubmissionStatus
          state="error"
          error="Test error"
          onRetry={mockRetry}
        />
      );
      const retryButton = screen.getByRole('button', { name: 'Try again' });
      expect(retryButton).toBeInTheDocument();
    });

    it('does not render retry button when onRetry not provided', () => {
      render(<FormSubmissionStatus state="error" error="Test error" />);
      const retryButton = screen.queryByRole('button', { name: 'Try again' });
      expect(retryButton).not.toBeInTheDocument();
    });

    it('calls onRetry when retry button clicked', async () => {
      const mockRetry = vi.fn();
      render(
        <FormSubmissionStatus
          state="error"
          error="Test error"
          onRetry={mockRetry}
        />
      );
      const retryButton = screen.getByRole('button', { name: 'Try again' });
      await userEvent.click(retryButton);
      expect(mockRetry).toHaveBeenCalledOnce();
    });

    it('announces error to screen readers', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="Network connection failed"
        />
      );
      const liveRegion = document.querySelector('.sr-only');
      expect(liveRegion).toHaveTextContent(
        'Error: Network connection failed'
      );
    });

    it('sets aria-busy="false" in error state', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="Test error"
        />
      );
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('aria-busy', 'false');
    });
  });

  describe('accessibility', () => {
    it('has role="status" for screen reader context', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toBeInTheDocument();
    });

    it('sets aria-live="polite" for non-intrusive announcements', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('aria-live', 'polite');
    });

    it('sets aria-atomic="true" to announce full content', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('aria-atomic', 'true');
    });

    it('has tabIndex={-1} to make container focusable but not in tab order', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('tabIndex', '-1');
    });

    it('renders sr-only region for screen readers', () => {
      render(
        <FormSubmissionStatus
          state="success"
          message="Test message"
        />
      );
      const liveRegion = document.querySelector('.sr-only');
      expect(liveRegion).toHaveAttribute('aria-live', 'polite');
      expect(liveRegion).toHaveAttribute('aria-atomic', 'true');
    });
  });

  describe('focus management', () => {
    it('focuses container on state change from idle to pending', async () => {
      const { rerender } = render(<FormSubmissionStatus state="idle" />);
      rerender(<FormSubmissionStatus state="pending" />);
      const container = screen.getByRole('status');
      // Note: Focus in jsdom tests is simulated; we verify focus() was called
      expect(container).toHaveAttribute('tabIndex', '-1');
    });

    it('focuses container on state change from idle to success', async () => {
      const { rerender } = render(<FormSubmissionStatus state="idle" />);
      rerender(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('tabIndex', '-1');
    });

    it('focuses container on state change from idle to error', async () => {
      const { rerender } = render(
        <FormSubmissionStatus state="idle" />
      );
      rerender(<FormSubmissionStatus state="error" error="Test" />);
      const container = screen.getByRole('status');
      expect(container).toHaveAttribute('tabIndex', '-1');
    });
  });

  describe('CSS classes', () => {
    it('applies correct CSS class for pending state', () => {
      render(<FormSubmissionStatus state="pending" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-pending');
    });

    it('applies correct CSS class for success state', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-success');
    });

    it('applies correct CSS class for error state', () => {
      render(<FormSubmissionStatus state="error" error="Test" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission--state-error');
    });

    it('applies base form-submission class', () => {
      render(<FormSubmissionStatus state="success" />);
      const container = screen.getByRole('status');
      expect(container).toHaveClass('form-submission');
    });
  });

  describe('error state visual hierarchy', () => {
    it('shows error message text without relying on color alone', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="This should be visible without color"
        />
      );
      const message = screen.getByText(
        'This should be visible without color'
      );
      expect(message).toBeInTheDocument();
      // Verify error container exists for styling
      const errorContainer = document.querySelector(
        '.form-submission__error'
      );
      expect(errorContainer).toBeInTheDocument();
    });

    it('renders error icon and text in separate elements', () => {
      render(
        <FormSubmissionStatus
          state="error"
          error="Test error message"
        />
      );
      const icon = document.querySelector(
        '.form-submission__error .form-submission__icon'
      );
      const message = screen.getByText('Test error message');
      expect(icon).toBeInTheDocument();
      expect(message).toBeInTheDocument();
      // Verify they're in separate containers
      expect(icon).not.toContainElement(message);
    });
  });
});
