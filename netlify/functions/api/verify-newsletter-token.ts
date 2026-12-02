/**
 * T029: Newsletter Email Verification Handler
 *
 * POST /api/verify-newsletter-token
 * Validates newsletter verification token and activates subscription.
 *
 * User Story: US5 - Newsletter Email Verification
 */

import { BlobsStore } from '../lib/blobs-store';
import { MailgunClient } from '../lib/mailgun-client';
import { activateSubscriber, getSubscriberKey } from '../lib/models/subscriber';
import { successResponse, errorResponse, handleError, validateTokenFormat, toNetlifyResponse } from '../lib/response-handler';

const blobsStore = new BlobsStore();
const mailgunClient = MailgunClient.create();

interface VerifyNewsletterTokenRequest {
  token: string;
}

interface VerifyNewsletterTokenResponse {
  success: boolean;
  message: string;
  email?: string;
}

export async function handler(
  event: any,
  context: any
): Promise<{ statusCode: number; body: string }> {
  if (event.httpMethod !== 'POST') {
    return toNetlifyResponse(errorResponse('METHOD_NOT_ALLOWED', 'Only POST requests are allowed'), 405);
  }

  try {
    const body: VerifyNewsletterTokenRequest = JSON.parse(event.body || '{}');
    const { token } = body;

    if (!token || typeof token !== 'string') {
      return toNetlifyResponse(errorResponse('INVALID_REQUEST', 'Token is required'), 400);
    }

    // Validate token format (64 char hex)
    const formatError = validateTokenFormat(token);
    if (formatError) {
      return toNetlifyResponse(formatError, 400);
    }

    // Look up token in Blobs (from subscription flow)
    const subscriber = await blobsStore.get(`verification-token:${token}`);
    if (!subscriber) {
      return toNetlifyResponse(errorResponse('TOKEN_INVALID', 'Token not found or already used'), 404);
    }

    // Check expiry (24 hours)
    const expiresAt = new Date(subscriber.verification_token_expires_at);
    if (new Date() > expiresAt) {
      return toNetlifyResponse(errorResponse('TOKEN_EXPIRED', 'Verification token has expired'), 401);
    }

    // Activate subscriber
    const activatedSubscriber = activateSubscriber(subscriber);

    // Update in Blobs (persist permanent record)
    await blobsStore.set(getSubscriberKey(subscriber.email, 'newsletter'), activatedSubscriber);

    // Delete verification token (single-use)
    await blobsStore.delete(`verification-token:${token}`);

    // Add to Mailgun newsletter list
    if (subscriber.mailgun_member_id) {
      // Update existing member
      await mailgunClient.updateMember('newsletter', subscriber.email, {
        subscribed: true,
        metadata: {
          verified_at: activatedSubscriber.verified_at,
          source: 'newsletter',
        },
      });
    } else {
      // Add as new member
      await mailgunClient.addMemberToList('newsletter', subscriber.email, {
        name: subscriber.first_name || undefined,
        subscribed: true,
        metadata: {
          verified_at: activatedSubscriber.verified_at,
          source: 'newsletter',
        },
      });
    }

    const response: VerifyNewsletterTokenResponse = {
      success: true,
      message: 'Email verified. You are now subscribed to our newsletter!',
      email: subscriber.email,
    };

    return toNetlifyResponse(successResponse(response), 200);
  } catch (error) {
    return toNetlifyResponse(handleError(error), 500);
  }
}
