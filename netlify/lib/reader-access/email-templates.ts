/**
 * T008: Email Template Builder
 *
 * HTML email templates for verification emails and transactional messages.
 * All templates include plaintext fallback for email clients without HTML support.
 *
 * Template types:
 * - Verification email (24-hour link expiry)
 * - Other transactional emails (future phases)
 */

export interface EmailTemplateContext {
  recipientName?: string;
  recipientEmail: string;
  verificationLink: string;
  expiryMinutes?: number;
  source?: 'newsletter' | 'read-the-draft' | 'waitlist';
}

/**
 * Generate HTML email body for verification.
 * Includes fallback plaintext and clear expiry messaging.
 */
export function buildVerificationEmailHtml(context: EmailTemplateContext): string {
  const { recipientName, recipientEmail, verificationLink, expiryMinutes = 10 } = context;

  const displayName = recipientName && recipientName.trim() ? recipientName : recipientEmail;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f9f9f9;
    }
    .container {
      background-color: #ffffff;
      border-radius: 8px;
      padding: 32px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .header {
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
      color: #000;
    }
    .greeting {
      margin: 24px 0;
      font-size: 16px;
      color: #333;
    }
    .cta-section {
      margin: 32px 0;
      text-align: center;
    }
    .cta-button {
      display: inline-block;
      background-color: #0066cc;
      color: #ffffff;
      padding: 12px 32px;
      text-decoration: none;
      border-radius: 4px;
      font-weight: 500;
      font-size: 16px;
    }
    .cta-button:hover {
      background-color: #0052a3;
    }
    .cta-link {
      word-break: break-all;
      color: #0066cc;
      text-decoration: underline;
      font-size: 12px;
      margin-top: 12px;
      font-family: monospace;
    }
    .expiry-notice {
      background-color: #fff9e6;
      border-left: 4px solid #ffc107;
      padding: 16px;
      margin: 24px 0;
      border-radius: 4px;
      font-size: 14px;
      color: #666;
    }
    .footer {
      border-top: 1px solid #f0f0f0;
      margin-top: 32px;
      padding-top: 16px;
      font-size: 12px;
      color: #999;
      text-align: center;
    }
    .footer-link {
      color: #0066cc;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Verify Your Email</h1>
    </div>

    <div class="greeting">
      Hello ${displayName},
    </div>

    <p>
      Thanks for joining us! To access your content, please verify your email address by clicking the button below.
    </p>

    <div class="cta-section">
      <a href="${verificationLink}" class="cta-button">Verify Email</a>
      <div class="cta-link">
        Or paste this link: ${verificationLink}
      </div>
    </div>

    <div class="expiry-notice">
      <strong>⏰ This code expires in ${expiryMinutes} minutes.</strong> If you don't verify your email within this time, you'll need to request a new code.
    </div>

    <p>
      If you didn't request this email, you can safely ignore it.
    </p>

    <div class="footer">
      <p>
        This One Time on Acid<br>
        <a href="https://thisonetimeonacid.com" class="footer-link">thisonetimeonacid.com</a>
      </p>
      <p style="margin: 8px 0 0 0; color: #ccc;">
        © 2026 This One Time on Acid. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Generate plaintext email body for verification.
 * Used as fallback for email clients without HTML support.
 */
export function buildVerificationEmailText(context: EmailTemplateContext): string {
  const { recipientName, recipientEmail, verificationLink, expiryMinutes = 10 } = context;

  const displayName = recipientName && recipientName.trim() ? recipientName : recipientEmail;

  return `Hello ${displayName},

Thanks for joining us! To access your content, please verify your email address by visiting the link below:

${verificationLink}

This code expires in ${expiryMinutes} minutes. If you don't verify your email within this time, you'll need to request a new code.

If you didn't request this email, you can safely ignore it.

---
This One Time on Acid
https://thisonetimeonacid.com
© 2026 This One Time on Acid. All rights reserved.`;
}

/**
 * Build complete email template with both HTML and plaintext.
 * Returns object ready to pass to Mailgun sendEmail().
 */
export function buildVerificationEmail(context: EmailTemplateContext): {
  html: string;
  text: string;
  subject: string;
} {
  return {
    subject: 'Verify Your Email — This One Time on Acid',
    html: buildVerificationEmailHtml(context),
    text: buildVerificationEmailText(context),
  };
}

/**
 * Build a simple welcome email (future use).
 * Placeholder for transactional emails in later phases.
 */
export function buildWelcomeEmail(recipientName: string, recipientEmail: string): {
  html: string;
  text: string;
  subject: string;
} {
  const displayName = recipientName && recipientName.trim() ? recipientName : recipientEmail;

  return {
    subject: 'Welcome to This One Time on Acid',
    html: `<h1>Welcome, ${displayName}!</h1><p>Your account is now verified. You can now access all chapters.</p>`,
    text: `Welcome, ${displayName}!\n\nYour account is now verified. You can now access all chapters.`,
  };
}
