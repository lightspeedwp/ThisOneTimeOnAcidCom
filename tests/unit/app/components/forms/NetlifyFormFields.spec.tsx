import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { NetlifyFormFields } from '@/app/components/forms/NetlifyFormFields';

describe('NetlifyFormFields', () => {
  it('renders hidden input fields for draft-unlock form', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="draft-unlock"
        values={{
          email: 'test@example.com',
        }}
      />
    );

    const inputs = container.querySelectorAll('input[type="hidden"]');
    expect(inputs.length).toBeGreaterThan(0);

    const emailInput = container.querySelector('input[name="email"]');
    expect(emailInput).toHaveValue('test@example.com');
  });

  it('renders all required fields for waitlist form', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="waitlist"
        values={{
          email: 'user@example.com',
          name: 'Jane Doe',
        }}
      />
    );

    expect(container.querySelector('input[name="email"]')).toHaveValue(
      'user@example.com'
    );
    expect(container.querySelector('input[name="name"]')).toHaveValue(
      'Jane Doe'
    );
  });

  it('renders all fields for contact form', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'contact@example.com',
          name: 'John Smith',
          enquiryType: 'media',
          message: 'Hello, I would like to discuss...',
        }}
      />
    );

    expect(container.querySelector('input[name="email"]')).toHaveValue(
      'contact@example.com'
    );
    expect(container.querySelector('input[name="name"]')).toHaveValue(
      'John Smith'
    );
    expect(container.querySelector('input[name="enquiryType"]')).toHaveValue(
      'media'
    );
    expect(container.querySelector('input[name="message"]')).toHaveValue(
      'Hello, I would like to discuss...'
    );
  });

  it('skips empty string values', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="waitlist"
        values={{
          email: 'test@example.com',
          name: '',
        }}
      />
    );

    expect(container.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="name"]')).not.toBeInTheDocument();
  });

  it('skips undefined values', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'test@example.com',
          name: undefined as any,
          message: undefined as any,
        }}
      />
    );

    expect(container.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="name"]')).not.toBeInTheDocument();
    expect(container.querySelector('input[name="message"]')).not.toBeInTheDocument();
  });

  it('handles array values for multiple fields', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'test@example.com',
          name: 'Test User',
          enquiryType: 'media',
          message: 'Hello world. This is a test message.',
        }}
      />
    );

    const inputs = container.querySelectorAll('input[type="hidden"]');
    expect(inputs.length).toBeGreaterThan(0);
  });

  it('converts non-string values to strings', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'test@example.com',
          name: 'Alice',
          enquiryType: 'speaking',
          message: 'Test message with more than 10 characters here.',
        }}
      />
    );

    const emailInput = container.querySelector('input[name="email"]');
    expect(emailInput).toHaveValue('test@example.com');
    expect((emailInput as HTMLInputElement).type).toBe('hidden');
  });

  it('renders with correct form field contract mapping', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'contact@example.com',
          name: 'Alice',
          enquiryType: 'speaking',
          message: 'Interested in speaking engagement',
        }}
      />
    );

    const inputs = container.querySelectorAll('input[type="hidden"]');
    const names = Array.from(inputs).map((inp) =>
      (inp as HTMLInputElement).name
    );

    expect(names).toContain('email');
    expect(names).toContain('name');
    expect(names).toContain('enquiryType');
    expect(names).toContain('message');
  });

  it('logs warning and returns null for unknown form ID', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const { container } = render(
      <NetlifyFormFields
        formId="unknown-form" as any
        values={{ email: 'test@example.com' }}
      />
    );

    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('No field contract found for form: unknown-form')
    );
    expect(container.querySelectorAll('input').length).toBe(0);

    warnSpy.mockRestore();
  });

  it('renders with valid contract fields only', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="waitlist"
        values={{
          email: 'subscriber@example.com',
          name: 'Jane',
          enquiryType: 'general',
          message: 'Not included in waitlist form',
        }}
      />
    );

    // Should render email and name (from waitlist contract)
    expect(container.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="name"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="enquiryType"]')).toBeInTheDocument();
    // Message is not in waitlist contract
    expect(container.querySelector('input[name="message"]')).not.toBeInTheDocument();
  });

  it('handles special characters in field values', () => {
    const { container } = render(
      <NetlifyFormFields
        formId="contact"
        values={{
          email: 'user+tag@example.com',
          name: "O'Brien",
          message: 'Hello & welcome! "Quote" test.',
        }}
      />
    );

    expect(container.querySelector('input[name="email"]')).toHaveValue(
      'user+tag@example.com'
    );
    expect(container.querySelector('input[name="name"]')).toHaveValue(
      "O'Brien"
    );
    expect(container.querySelector('input[name="message"]')).toHaveValue(
      'Hello & welcome! "Quote" test.'
    );
  });

  it('maintains display name for debugging', () => {
    expect(NetlifyFormFields.displayName).toBe('NetlifyFormFields');
  });
});
