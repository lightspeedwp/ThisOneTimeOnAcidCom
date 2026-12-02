/**
 * T012: Subscriber Model/Schema
 *
 * Email subscription record for newsletter, waitlist, and read-the-draft lists.
 * Stored in Netlify Blobs with key format: subscriber:{source}:{email}
 *
 * Schema: .github/specs/007-book-distribution-pages/data-model.md#entity-subscriber
 */

import { v4 as uuidv4 } from 'uuid';

export type SubscriberSource = 'newsletter' | 'waitlist' | 'read-the-draft';
export type SubscriberStatus = 'pending' | 'active' | 'unsubscribed';

export interface Subscriber {
  id: string; // UUID
  email: string; // Max 255
  first_name?: string; // Max 100, optional
  source: SubscriberSource; // newsletter, waitlist, read-the-draft
  status: SubscriberStatus; // pending, active, unsubscribed
  verification_token?: string; // 64-char hex, only when status=pending
  verification_token_expires_at?: string; // ISO 8601, only when status=pending
  subscribed_at: string; // ISO 8601 UTC
  verified_at?: string; // ISO 8601 UTC, only when status=active
  unsubscribed_at?: string; // ISO 8601 UTC, only when status=unsubscribed
  mailgun_member_id?: string; // Max 128
  metadata?: Record<string, unknown>; // Additional data (signup_page, referrer, etc)
}

export interface CreateSubscriberInput {
  email: string;
  first_name?: string;
  source: SubscriberSource;
  verification_token: string;
  verification_token_expires_at: Date;
  metadata?: Record<string, unknown>;
}

export interface UpdateSubscriberInput {
  status?: SubscriberStatus;
  verified_at?: Date;
  unsubscribed_at?: Date;
  mailgun_member_id?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Validation rules for Subscriber fields.
 */
export const SubscriberValidation = {
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  emailMaxLength: 255,
  firstNameMaxLength: 100,
  verificationTokenLength: 64,
  mailgunMemberIdMaxLength: 128,
  validSources: ['newsletter', 'waitlist', 'read-the-draft'] as const,
  validStatuses: ['pending', 'active', 'unsubscribed'] as const,
};

/**
 * Validate subscriber fields.
 * Returns array of validation errors (empty if valid).
 */
export function validateSubscriber(subscriber: Partial<Subscriber>): string[] {
  const errors: string[] = [];

  // Email validation
  if (!subscriber.email) {
    errors.push('Email is required');
  } else if (!SubscriberValidation.emailRegex.test(subscriber.email)) {
    errors.push('Email format is invalid');
  } else if (subscriber.email.length > SubscriberValidation.emailMaxLength) {
    errors.push(`Email exceeds maximum length of ${SubscriberValidation.emailMaxLength}`);
  }

  // First name validation
  if (subscriber.first_name && subscriber.first_name.length > SubscriberValidation.firstNameMaxLength) {
    errors.push(`First name exceeds maximum length of ${SubscriberValidation.firstNameMaxLength}`);
  }

  // Source validation
  if (!subscriber.source) {
    errors.push('Source is required');
  } else if (!SubscriberValidation.validSources.includes(subscriber.source)) {
    errors.push(`Source must be one of: ${SubscriberValidation.validSources.join(', ')}`);
  }

  // Status validation
  if (!subscriber.status) {
    errors.push('Status is required');
  } else if (!SubscriberValidation.validStatuses.includes(subscriber.status)) {
    errors.push(`Status must be one of: ${SubscriberValidation.validStatuses.join(', ')}`);
  }

  // Verification token validation
  if (subscriber.status === 'pending') {
    if (!subscriber.verification_token) {
      errors.push('Verification token is required when status is pending');
    } else if (subscriber.verification_token.length !== SubscriberValidation.verificationTokenLength) {
      errors.push(
        `Verification token must be ${SubscriberValidation.verificationTokenLength} characters`
      );
    } else if (!/^[a-f0-9]+$/.test(subscriber.verification_token)) {
      errors.push('Verification token must be hexadecimal');
    }

    if (!subscriber.verification_token_expires_at) {
      errors.push('Verification token expiry is required when status is pending');
    }
  } else if (subscriber.verification_token) {
    errors.push('Verification token should only be present when status is pending');
  }

  // Verified_at must be set when status is active
  if (subscriber.status === 'active' && !subscriber.verified_at) {
    errors.push('Verified_at must be set when status is active');
  }

  // Unsubscribed_at must be set when status is unsubscribed
  if (subscriber.status === 'unsubscribed' && !subscriber.unsubscribed_at) {
    errors.push('Unsubscribed_at must be set when status is unsubscribed');
  }

  return errors;
}

/**
 * Create a new pending subscriber record.
 * Ready to be stored in Netlify Blobs.
 */
export function createPendingSubscriber(
  email: string,
  verificationToken: string,
  source: SubscriberSource,
  firstName?: string,
  metadata?: Record<string, unknown>
): Subscriber {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours

  const subscriber: Subscriber = {
    id: uuidv4(),
    email,
    first_name: firstName,
    source,
    status: 'pending',
    verification_token: verificationToken,
    verification_token_expires_at: expiresAt.toISOString(),
    subscribed_at: now.toISOString(),
    metadata,
  };

  // Validate before returning
  const errors = validateSubscriber(subscriber);
  if (errors.length > 0) {
    throw new Error(`Invalid subscriber: ${errors.join(', ')}`);
  }

  return subscriber;
}

/**
 * Activate a pending subscriber after email verification.
 * Returns updated subscriber record.
 * Note: mailgunMemberId is optional - can be updated separately via updateMember
 */
export function activateSubscriber(
  subscriber: Subscriber,
  mailgunMemberId?: string
): Subscriber {
  if (subscriber.status !== 'pending') {
    throw new Error('Only pending subscribers can be activated');
  }

  const updated: Subscriber = {
    ...subscriber,
    status: 'active',
    verified_at: new Date().toISOString(),
    mailgun_member_id: mailgunMemberId || subscriber.mailgun_member_id,
    // Clear verification token (no longer needed)
    verification_token: undefined,
    verification_token_expires_at: undefined,
  };

  const errors = validateSubscriber(updated);
  if (errors.length > 0) {
    throw new Error(`Invalid subscriber after activation: ${errors.join(', ')}`);
  }

  return updated;
}

/**
 * Unsubscribe an active subscriber.
 * Returns updated subscriber record.
 */
export function unsubscribeSubscriber(subscriber: Subscriber): Subscriber {
  const updated: Subscriber = {
    ...subscriber,
    status: 'unsubscribed',
    unsubscribed_at: new Date().toISOString(),
  };

  const errors = validateSubscriber(updated);
  if (errors.length > 0) {
    throw new Error(`Invalid subscriber after unsubscribe: ${errors.join(', ')}`);
  }

  return updated;
}

/**
 * Check if a subscriber's verification token has expired.
 */
export function isVerificationTokenExpired(subscriber: Subscriber): boolean {
  if (!subscriber.verification_token_expires_at) {
    return true; // No token = expired
  }

  return new Date() > new Date(subscriber.verification_token_expires_at);
}

/**
 * Generate Blobs storage key for a subscriber.
 * Format: subscriber:{source}:{email}
 */
export function getSubscriberKey(email: string, source: SubscriberSource): string {
  return `subscriber:${source}:${email}`;
}
