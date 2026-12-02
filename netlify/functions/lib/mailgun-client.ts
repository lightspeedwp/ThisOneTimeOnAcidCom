/**
 * T007: Mailgun Client Initialization
 *
 * Email service client for newsletter subscriptions, verification emails, and transactional messages.
 * Uses: mailgun.js v9.3.0 (already installed)
 *
 * Mailing lists:
 * - newsletter: Newsletter subscribers
 * - waitlist: Read the Draft waitlist
 * - read-the-draft: Draft access subscribers
 */

import FormData from 'form-data';
import Mailgun from 'mailgun.js';

export interface MailgunClientConfig {
  apiKey: string;
  domain: string;
  fromEmail?: string;
  fromName?: string;
}

export interface MailgunEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export interface MailgunMemberOptions {
  email: string;
  firstName?: string;
  lastName?: string;
  variables?: Record<string, unknown>;
}

export const MAILING_LISTS = {
  NEWSLETTER: 'newsletter',
  WAITLIST: 'waitlist',
  READ_THE_DRAFT: 'read-the-draft',
} as const;

export type MailingListName = typeof MAILING_LISTS[keyof typeof MAILING_LISTS];

/**
 * Mailgun client wrapper for email operations.
 */
export class MailgunClient {
  private mg: ReturnType<Mailgun>;
  private domain: string;
  private fromEmail: string;
  private fromName: string;

  constructor(config: MailgunClientConfig) {
    if (!config.apiKey || !config.domain) {
      throw new Error('Mailgun API key and domain are required');
    }

    this.domain = config.domain;
    this.fromEmail = config.fromEmail || `noreply@${config.domain}`;
    this.fromName = config.fromName || 'This One Time on Acid';

    // Initialize Mailgun SDK
    const mg = new Mailgun(FormData);
    this.mg = mg.client({
      username: 'api',
      key: config.apiKey,
    });
  }

  /**
   * Send a transactional email.
   *
   * @param options Email options (to, subject, html, etc.)
   * @returns Mailgun response with message ID
   */
  async sendEmail(options: MailgunEmailOptions): Promise<string> {
    try {
      const response = await this.mg.messages.create(this.domain, {
        from: `${this.fromName} <${this.fromEmail}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
        replyTo: options.replyTo,
      });

      return response.id;
    } catch (error) {
      throw new Error(
        `Failed to send email: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Create a mailing list (or get existing).
   * Lists are idempotent - creating an existing list is safe.
   *
   * @param listName Name of mailing list (newsletter, waitlist, read-the-draft)
   * @param description Human-readable description
   */
  async createMailingList(listName: MailingListName, description: string): Promise<void> {
    try {
      // Note: Creating a list that exists will fail in Mailgun
      // In production, we'd check existence first or handle the error
      await this.mg.lists.create(this.domain, {
        address: `${listName}@${this.domain}`,
        description,
      });
    } catch (error) {
      // List might already exist - that's OK in idempotent setup
      if (error instanceof Error && error.message.includes('already exists')) {
        return;
      }
      throw new Error(
        `Failed to create mailing list: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Add a member to a mailing list.
   *
   * @param listName Mailing list name
   * @param memberOptions Member details (email, firstName, etc.)
   * @returns Member ID or response
   */
  async addMemberToList(
    listName: MailingListName,
    memberOptions: MailgunMemberOptions
  ): Promise<string> {
    try {
      const listAddress = `${listName}@${this.domain}`;

      const response = await this.mg.lists.members.createMember(listAddress, {
        address: memberOptions.email,
        name: memberOptions.firstName
          ? `${memberOptions.firstName}${memberOptions.lastName ? ` ${memberOptions.lastName}` : ''}`
          : undefined,
        variables: memberOptions.variables ? JSON.stringify(memberOptions.variables) : undefined,
      });

      return response.member.address;
    } catch (error) {
      throw new Error(
        `Failed to add member to list: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Update a member in a mailing list.
   * Useful for marking verified, changing status, etc.
   *
   * @param listName Mailing list name
   * @param email Member email to update
   * @param variables New member variables/metadata
   */
  async updateMember(
    listName: MailingListName,
    email: string,
    variables: Record<string, unknown>
  ): Promise<void> {
    try {
      const listAddress = `${listName}@${this.domain}`;

      await this.mg.lists.members.updateMember(listAddress, email, {
        variables: JSON.stringify(variables),
      });
    } catch (error) {
      throw new Error(
        `Failed to update member: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Remove a member from a mailing list.
   *
   * @param listName Mailing list name
   * @param email Member email to remove
   */
  async removeMemberFromList(listName: MailingListName, email: string): Promise<void> {
    try {
      const listAddress = `${listName}@${this.domain}`;
      await this.mg.lists.members.deleteMember(listAddress, email);
    } catch (error) {
      throw new Error(
        `Failed to remove member from list: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }
}

/**
 * Factory function to create a Mailgun client from environment variables.
 * Expects MAILGUN_API_KEY and MAILGUN_DOMAIN to be set.
 */
export function createMailgunClient(): MailgunClient {
  const apiKey = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;

  if (!apiKey || !domain) {
    throw new Error(
      'Mailgun configuration missing. Set MAILGUN_API_KEY and MAILGUN_DOMAIN environment variables.'
    );
  }

  return new MailgunClient({ apiKey, domain });
}

/**
 * Singleton instance (lazy-loaded).
 */
let singleton: MailgunClient | null = null;

export function getMailgunClient(): MailgunClient {
  if (!singleton) {
    singleton = createMailgunClient();
  }
  return singleton;
}
