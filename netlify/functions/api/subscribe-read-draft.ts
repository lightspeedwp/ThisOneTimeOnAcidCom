/**
 * T020: Subscribe Read the Draft API Handler
 *
 * POST /api/subscribe-read-draft
 * Email signup for Read the Draft ebook access.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { generateVerificationToken } from '../lib/token-generator';
import { BlobsStore } from '../lib/blobs-store';
import { MailgunClient } from '../lib/mailgun-client';
import { buildVerificationEmail } from '../lib/email-templates';
import { createPendingSubscriber, getSubscriberKey } from '../lib/models/subscriber';
import { successResponse, errorResponse, handleError, validateEmail, toNetlifyResponse } from '../lib/response-handler';

const blobsStore = new BlobsStore();
const mailgunClient = MailgunClient.create();

interface SubscribeReadDraftRequest {
  email: string;
  first_name?: string;
}

interface SubscribeReadDraftResponse {
  success: boolean;
  message: string;
  email: string;
}

export async function handler(
  event: any,
  context: any
): Promise<{ statusCode: number; body: string }> {
  if (event.httpMethod !== 'POST') {
    return toNetlifyResponse(errorResponse('METHOD_NOT_ALLOWED', 'Only POST requests are allowed'), 405);
  }

  try {
    const body: SubscribeReadDraftRequest = JSON.parse(event.body || '{}');
    const { email, first_name } = body;

    if (!email) {
      return toNetlifyResponse(errorResponse('INVALID_EMAIL', 'Email is required'), 400);
    }

    // Validate email
    const emailError = validateEmail(email);
    if (emailError) {
      return toNetlifyResponse(emailError, 400);
    }

    // Check for existing subscriber (read-the-draft source)
    const existing = await blobsStore.get(getSubscriberKey(email, 'read-the-draft'));
    if (existing) {
      return toNetlifyResponse(
        errorResponse('EMAIL_ALREADY_SUBSCRIBED', 'This email is already registered for Read the Draft access'),
        409
      );
    }

    // Generate verification token
    const verificationToken = generateVerificationToken();

    // Create subscriber record
    const subscriber = createPendingSubscriber(email, verificationToken, 'read-the-draft', first_name);

    // Store in Blobs (24-hour TTL for verification)
    await blobsStore.setWithTtl(getSubscriberKey(email, 'read-the-draft'), subscriber, 'VERIFICATION_TOKEN');

    // Also store token for direct lookup
    await blobsStore.setWithTtl(`verification-token:${verificationToken}`, subscriber, 'VERIFICATION_TOKEN');

    // Send verification email
    const { html, text } = buildVerificationEmail(
      first_name || 'Reader',
      `${process.env.SITE_URL || 'https://thisisonetimonacid.com'}/read-the-draft?verify=${verificationToken}`
    );

    await mailgunClient.sendEmail({
      to: email,
      subject: 'Verify Your Email — Get Free Access to Read the Draft',
      text,
      html,
    });

    const response: SubscribeReadDraftResponse = {
      success: true,
      message: 'Verification email sent. Please check your inbox.',
      email,
    };

    return toNetlifyResponse(successResponse(response), 201);
  } catch (error) {
    return toNetlifyResponse(handleError(error), 500);
  }
}
