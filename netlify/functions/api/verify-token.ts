/**
 * T019: Verification Token API Handler
 *
 * POST /api/verify-token
 * Validates a verification token and creates a reader session.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { generateSessionToken } from '../lib/token-generator';
import { BlobsStore } from '../lib/blobs-store';
import { createReaderSession, getSessionKey, getSessionTokenKey } from '../lib/models/reader-session';
import { successResponse, errorResponse, handleError, validateTokenFormat, toNetlifyResponse } from '../lib/response-handler';

const blobsStore = new BlobsStore();

interface VerifyTokenRequest {
  token: string;
}

interface VerifyTokenResponse {
  success: boolean;
  message: string;
  session_token?: string;
  email?: string;
  expires_at?: string;
}

export async function handler(
  event: any,
  context: any
): Promise<{ statusCode: number; body: string }> {
  if (event.httpMethod !== 'POST') {
    return toNetlifyResponse(errorResponse('METHOD_NOT_ALLOWED', 'Only POST requests are allowed'), 405);
  }

  try {
    const body: VerifyTokenRequest = JSON.parse(event.body || '{}');
    const { token } = body;

    if (!token || typeof token !== 'string') {
      return toNetlifyResponse(errorResponse('INVALID_REQUEST', 'Token is required'), 400);
    }

    // Validate token format (64 char hex)
    const formatError = validateTokenFormat(token);
    if (formatError) {
      return toNetlifyResponse(formatError, 400);
    }

    // Look up token in Blobs (from subscription/verification flow)
    const subscriber = await blobsStore.get(`verification-token:${token}`);
    if (!subscriber) {
      return toNetlifyResponse(errorResponse('TOKEN_INVALID', 'Token not found or already used'), 404);
    }

    // Check expiry
    const expiresAt = new Date(subscriber.verification_token_expires_at);
    if (new Date() > expiresAt) {
      return toNetlifyResponse(errorResponse('TOKEN_EXPIRED', 'Verification token has expired'), 401);
    }

    // Mark token as consumed (delete it - single use only)
    await blobsStore.delete(`verification-token:${token}`);

    // Create reader session
    const sessionToken = generateSessionToken();
    const readerSession = createReaderSession(
      subscriber.email,
      sessionToken,
      subscriber.source,
      undefined
    );

    // Store session in Blobs (30-day TTL)
    await blobsStore.setWithTtl(getSessionKey(subscriber.email), readerSession, 'SESSION_TOKEN');
    await blobsStore.setWithTtl(getSessionTokenKey(sessionToken), readerSession, 'SESSION_TOKEN');

    const response: VerifyTokenResponse = {
      success: true,
      message: 'Email verified. Session created.',
      session_token: sessionToken,
      email: subscriber.email,
      expires_at: readerSession.expires_at,
    };

    return toNetlifyResponse(successResponse(response), 200);
  } catch (error) {
    return toNetlifyResponse(handleError(error), 500);
  }
}
