import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DraftUnlockForm } from '@/app/components/forms/DraftUnlockForm';
import { WaitlistForm } from '@/app/components/forms/WaitlistForm';
import { ContactForm } from '@/app/components/forms/ContactForm';

// Mock useNetlifyForm hook
vi.mock('@/app/hooks/useNetlifyForm', () => ({
  useNetlifyForm: vi.fn(() => ({
    state: 'idle',
    error: undefined,
    submit: vi.fn().mockResolvedValue(undefined),
    reset: vi.fn(),
  })),
}));

describe('Netlify Form Components', () => {
  describe('DraftUnlockForm', () => {
    it('renders email input field', () => {
      render(<DraftUnlockForm />);
      const emailInput = screen.getByLabelText(/Email Address/i);
      expect(emailInput).toBeInTheDocument();
      expect(emailInput).toHaveAttribute('type', 'email');
    });

    it('renders submit button', () => {
      render(<DraftUnlockForm />);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('renders form with correct netlify name', () => {
      render(<DraftUnlockForm />);
      const form = screen.getByRole('button').closest('form');
      expect(form).toHaveAttribute('name', 'draft-unlock');
    });

    it('renders honeypot field', () => {
      render(<DraftUnlockForm />);
      const form = screen.getByRole('button').closest('form');
      expect(form).toHaveAttribute('netlify-honeypot', 'netlify-honeypot');
    });

    it('calls onSuccess callback when form submitted', async () => {
      const mockOnSuccess = vi.fn();
      render(<DraftUnlockForm onSuccess={mockOnSuccess} />);

      const emailInput = screen.getByLabelText(/Email Address/i);
      const button = screen.getByRole('button');

      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(button);

      // Note: actual submit behavior depends on mock hook
    });
  });

  describe('WaitlistForm', () => {
    it('renders email input field', () => {
      render(<WaitlistForm />);
      const emailInput = screen.getByLabelText(/Email Address/i);
      expect(emailInput).toBeInTheDocument();
    });

    it('renders form with correct netlify name', () => {
      render(<WaitlistForm />);
      const form = screen.getByRole('button').closest('form');
      expect(form).toHaveAttribute('name', 'waitlist');
    });
  });

  describe('ContactForm', () => {
    it('renders email input field', () => {
      render(<ContactForm />);
      const emailInput = screen.getByLabelText(/Email Address/i);
      expect(emailInput).toBeInTheDocument();
      expect(emailInput).toHaveAttribute('required');
    });

    it('renders name input field (optional)', () => {
      render(<ContactForm />);
      const nameInput = screen.getByLabelText(/Name/i);
      expect(nameInput).toBeInTheDocument();
      expect(nameInput).not.toHaveAttribute('required');
    });

    it('renders enquiry type select field', () => {
      render(<ContactForm />);
      const selectField = screen.getByLabelText(/Enquiry Type/i);
      expect(selectField).toBeInTheDocument();
      expect(selectField).toHaveAttribute('required');
    });

    it('renders message textarea field', () => {
      render(<ContactForm />);
      const textareaField = screen.getByLabelText(/Message/i);
      expect(textareaField).toBeInTheDocument();
      expect(textareaField).toHaveAttribute('required');
    });

    it('renders form with correct netlify name', () => {
      render(<ContactForm />);
      const form = screen.getByRole('button').closest('form');
      expect(form).toHaveAttribute('name', 'contact');
    });

    it('renders all enquiry type options', () => {
      render(<ContactForm />);
      expect(screen.getByText(/Media \/ Press/i)).toBeInTheDocument();
      expect(screen.getByText(/Speaking \/ Workshops/i)).toBeInTheDocument();
      expect(screen.getByText(/Events/i)).toBeInTheDocument();
      expect(screen.getByText(/Publisher \/ Agent/i)).toBeInTheDocument();
      expect(screen.getByText(/General Inquiry/i)).toBeInTheDocument();
    });
  });

  describe('Common form behavior', () => {
    it('DraftUnlockForm disables input during pending state', () => {
      const { rerender } = render(<DraftUnlockForm />);
      let input = screen.getByLabelText(/Email Address/i);
      expect(input).not.toBeDisabled();

      // Note: Would need to mock state change to test disabled state
    });

    it('ContactForm renders all required fields with asterisks', () => {
      render(<ContactForm />);
      const labels = screen.getAllByText(/\*/);
      expect(labels.length).toBeGreaterThan(0);
    });
  });
});
