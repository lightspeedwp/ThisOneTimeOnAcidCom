/**
 * T013: Newsletter Subscribe API Handler
 *
 * POST /api/subscribe-newsletter
 * Handles newsletter email subscription with verification flow.
 *
 * Request body:
 * {
 *   "email": "user@example.com",
 *   "first_name": "John" // optional
 * }
 *
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "email": "user@example.com",
 *     "message": "Verification email sent"
 *   },
 *   "code": 201
 * }
 */

import { Handler } from '@netlify/functions';
import { getStore, BlobKeys, TTL } from '../lib/blobs-store';
import { getMailgunClient, MAILING_LISTS } from '../lib/mailgun-client';
import { generateVerificationToken } from '../../src/lib/token-generator';
import { buildVerificationEmail } from '../lib/email-templates';
import {
  createPendingSubscriber,
  getSubscriberKey,
  validateSubscriber,
  SubscriberSource,
} from '../lib/models/subscriber';
import {
  successResponse,
  errorResponse,
  handleError,
  validateEmail,
  toNetlifyResponse,
  ApiResponse,
} from '../lib/response-handler';

interface SubscribeRequest {
  email?: string;
  first_name?: string;
}

interface SubscribeResponseData {
  email: string;
  message: string;
}

const handler: Handler = async (event) => {
  try {
    // Only allow POST
    if (event.httpMethod !== 'POST') {
      return toNetlifyResponse(errorResponse('INVALID_REQUEST', 'Only POST requests are allowed'));
    }

    // Parse request body
    let body: SubscribeRequest;
    try {
      body = JSON.parse(event.body || '{}');
    } catch {
      return toNetlifyResponse(errorResponse('INVALID_REQUEST', 'Request body must be valid JSON'));
    }

    // Validate email
    const emailError = validateEmail(body.email || '');
    if (emailError) {
      return toNetlifyResponse(emailError);
    }

    const email = body.email!.toLowerCase().trim();
    const firstName = body.first_name?.trim();

    // Check if already subscribed
    const store = getStore();
    const subscriberKey = getSubscriberKey('newsletter', email);
    const existingSubscriber = await store.getWithTtl(subscriberKey);

    if (existingSubscriber) {
      return toNetlifyResponse(
        errorResponse(
          'EMAIL_ALREADY_SUBSCRIBED',
          'This email is already subscribed to our newsletter'
        )
      );
    }

    // Generate verification token
    const { token, expiresAt } = generateVerificationToken();

    // Create pending subscriber record
    const subscriber = createPendingSubscriber({
      email,
      first_name: firstName,
      source: 'newsletter',
      verification_token: token,
      verification_token_expires_at: expiresAt,
      metadata: {
        signup_page: '/newsletter',
        user_agent: event.headers['user-agent'],
      },
    });

    // Store subscriber in Blobs with 24-hour TTL (or longer for active subscribers)
    // For pending: store until verified or 24 hours pass
    await store.setWithTtl(subscriberKey, subscriber, expiresAt);

    // Also store token temporarily for quick lookup during verification
    const tokenKey = BlobKeys.verificationToken(token);
    await store.setWithTtl(
      tokenKey,
      {
        email,
        source: 'newsletter',
        subscriberId: subscriber.id,
      },
      expiresAt
    );

    // Send verification email
    const mailgun = getMailgunClient();
    const verificationLink = `${process.env.SITE_URL || 'https://thisonetimeonacid.com'}/newsletter?verify=${token}`;

    const emailTemplate = buildVerificationEmail({
      recipientName: firstName,
      recipientEmail: email,
      verificationLink,
      expiryHours: 24,
      source: 'newsletter',
    });

    try {
      await mailgun.sendEmail({
        to: email,
        subject: emailTemplate.subject,
        html: emailTemplate.html,
        text: emailTemplate.text,
      });
    } catch (mailError) {
      console.error('Mailgun error:', mailError);
      // Email failed - still return success to user, but log for monitoring
      // In production, we'd use a retry queue here
      throw new Error(`Failed to send verification email: ${String(mailError)}`);
    }

    // Return success
    const response: ApiResponse<SubscribeResponseData> = successResponse(
      {
        email,
        message: 'Verification email sent. Please check your inbox.',
      },
      201
    );

    return toNetlifyResponse(response);
  } catch (error) {
    console.error('Subscribe handler error:', error);
    return toNetlifyResponse(handleError(error));
  }
};

export { handler };
