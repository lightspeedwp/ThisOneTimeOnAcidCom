// POST /api/reader/code-requests
// Create verification code and send via email
// Resend invalidates previous code for same email
// Rate limited: 5 min cooldown per email + 10/hour per IP (RA-T030)

import { createJsonResponse, responses } from '../lib/reader-access/responses';
import { createVerificationCode, generateCode, CODE_EXPIRY_MINUTES } from '../lib/reader-access/codes';
import { storeCode, deleteCode } from '../lib/reader-access/store';
import { sendEmailViaResend } from '../lib/reader-access/resend-mailer';
import { buildVerificationEmail } from '../lib/reader-access/email-templates';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Rate limit tracking: email -> last request time
export const emailRateLimits = new Map<string, number>();
// Rate limit tracking: IP -> request count + window start
export const ipRateLimits = new Map<string, { count: number; resetAt: number }>();
const EMAIL_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
const IP_MAX_PER_HOUR = 10;
const IP_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function getClientIp(req: Request): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
         req.headers.get('cf-connecting-ip') ||
         '0.0.0.0';
}

export default async function handler(
  req: Request
): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response('{"state":"provider-failure"}', { status: 405, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    // Parse request body
    const body = await req.json();
    const { email } = body as Record<string, unknown>;

    // Validate email
    if (!email || typeof email !== 'string') {
      return createJsonResponse(responses.invalid(), 400);
    }

    if (!EMAIL_REGEX.test(email)) {
      return createJsonResponse(responses.invalid(), 400);
    }

    // Check email-based rate limit (5-minute cooldown)
    const normalizedEmail = email.toLowerCase().trim();
    const lastEmailRequest = emailRateLimits.get(normalizedEmail);
    if (lastEmailRequest && Date.now() - lastEmailRequest < EMAIL_COOLDOWN_MS) {
      return createJsonResponse(responses.limited(), 429);
    }

    // Check IP-based rate limit (10 per hour)
    const clientIp = getClientIp(req);
    const ipLimit = ipRateLimits.get(clientIp) || { count: 0, resetAt: Date.now() + IP_WINDOW_MS };
    if (Date.now() > ipLimit.resetAt) {
      ipLimit.count = 0;
      ipLimit.resetAt = Date.now() + IP_WINDOW_MS;
    }
    if (ipLimit.count >= IP_MAX_PER_HOUR) {
      return createJsonResponse(responses.limited(), 429);
    }
    ipLimit.count++;
    ipRateLimits.set(clientIp, ipLimit);

    // Delete previous code for this email (recovery: invalidate old)
    await deleteCode(email).catch(() => {
      // Ignore deletion errors
    });

    // Create new verification code
    // Hash the same code that is emailed (previously two different codes
    // were generated, so the emailed code could never verify)
    const code = generateCode();
    const verificationCode = createVerificationCode(code);

    // Store code
    await storeCode(email, {
      codeHash: verificationCode.codeHash,
      salt: verificationCode.salt,
      createdAt: verificationCode.createdAt,
      expiresAt: verificationCode.expiresAt,
      attemptCount: verificationCode.attemptCount,
      maxAttempts: verificationCode.maxAttempts,
    });

    // Build verification email with expiry derived from CODE_EXPIRY_MINUTES
    const emailBody = buildVerificationEmail({
      recipientEmail: email,
      verificationLink: `https://thisonetimeonacid.com/verify?code=${code}`,
      expiryHours: CODE_EXPIRY_MINUTES / 60,
    });

    // Send via Resend (with automatic queue fallback on failure)
    const emailResult = await sendEmailViaResend({
      to: email,
      subject: emailBody.subject,
      html: emailBody.html,
      text: emailBody.text,
      tags: {
        type: 'verification',
        source: 'reader-access',
      },
    });

    // Return response based on email result
    if (emailResult.status === 'accepted') {
      // Track rate limit on successful request
      emailRateLimits.set(normalizedEmail, Date.now());
      return createJsonResponse(
        responses.received(verificationCode.expiresAt),
        202
      );
    } else if (emailResult.status === 'queued') {
      // Email queued for retry (Resend rate limited or temporarily unavailable)
      emailRateLimits.set(normalizedEmail, Date.now());
      return createJsonResponse(
        responses.received(verificationCode.expiresAt),
        202
      );
    } else {
      return createJsonResponse(responses.uncertain(), 502);
    }
  } catch (err) {
    if (err instanceof SyntaxError) {
      return createJsonResponse(responses.invalid(), 400);
    }
    return createJsonResponse(responses.error(err instanceof Error ? err.message : 'Unknown error'), 502);
  }
}
