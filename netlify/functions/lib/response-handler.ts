/**
 * T011: API Response Handler
 *
 * Standardized response formatting for all API endpoints.
 * Ensures consistent error/success response structure for client consumption.
 *
 * Response structure:
 * - Success: { success: true, data: T, code: 200 }
 * - Error: { success: false, error: 'ERROR_CODE', message: 'User-friendly message', code: 400 }
 */

export type ErrorCode =
  | 'INVALID_EMAIL'
  | 'EMAIL_ALREADY_SUBSCRIBED'
  | 'TOKEN_EXPIRED'
  | 'TOKEN_INVALID'
  | 'TOKEN_NOT_FOUND'
  | 'MAILGUN_ERROR'
  | 'STORAGE_ERROR'
  | 'INVALID_REQUEST'
  | 'INTERNAL_SERVER_ERROR'
  | 'RATE_LIMITED'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND';

export interface SuccessResponse<T> {
  success: true;
  data: T;
  code: number;
}

export interface ErrorResponse {
  success: false;
  error: ErrorCode;
  message: string;
  code: number;
  details?: Record<string, unknown>;
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;

export function isErrorResponse<T>(response: ApiResponse<T>): response is ErrorResponse {
  return response.success === false;
}

export function isSuccessResponse<T>(response: ApiResponse<T>): response is SuccessResponse<T> {
  return response.success === true;
}

/**
 * HTTP status code for each error type.
 */
const ERROR_STATUS_CODES: Record<ErrorCode, number> = {
  INVALID_EMAIL: 400,
  EMAIL_ALREADY_SUBSCRIBED: 409,
  TOKEN_EXPIRED: 401,
  TOKEN_INVALID: 400,
  TOKEN_NOT_FOUND: 404,
  MAILGUN_ERROR: 500,
  STORAGE_ERROR: 500,
  INVALID_REQUEST: 400,
  INTERNAL_SERVER_ERROR: 500,
  RATE_LIMITED: 429,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
};

/**
 * User-friendly error messages.
 * Maps error codes to messages for client display.
 */
const ERROR_MESSAGES: Record<ErrorCode, string> = {
  INVALID_EMAIL: 'Please enter a valid email address.',
  EMAIL_ALREADY_SUBSCRIBED: 'This email is already subscribed.',
  TOKEN_EXPIRED: 'Your verification link has expired. Please request a new one.',
  TOKEN_INVALID: 'The verification link is invalid or malformed.',
  TOKEN_NOT_FOUND: 'Verification link not found. It may have expired.',
  MAILGUN_ERROR: 'Failed to send email. Please try again later.',
  STORAGE_ERROR: 'Failed to process your request. Please try again.',
  INVALID_REQUEST: 'The request is invalid. Please check your input.',
  INTERNAL_SERVER_ERROR: 'Something went wrong. Our team has been notified.',
  RATE_LIMITED: 'Too many requests. Please wait a moment and try again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
};

/**
 * Create a successful response.
 *
 * @param data Response data
 * @param code HTTP status code (default: 200)
 */
export function successResponse<T>(data: T, code = 200): SuccessResponse<T> {
  return {
    success: true,
    data,
    code,
  };
}

/**
 * Create an error response.
 *
 * @param error Error code
 * @param message Optional custom message (overrides default)
 * @param details Optional additional details
 */
export function errorResponse(
  error: ErrorCode,
  message?: string,
  details?: Record<string, unknown>
): ErrorResponse {
  return {
    success: false,
    error,
    message: message || ERROR_MESSAGES[error],
    code: ERROR_STATUS_CODES[error],
    ...(details && { details }),
  };
}

/**
 * Handle a thrown error and convert to response format.
 * Logs error details for debugging.
 */
export function handleError(err: unknown): ErrorResponse {
  console.error('API Error:', err);

  if (err instanceof Error) {
    const message = err.message;

    // Try to map known error messages to error codes
    if (message.includes('email')) {
      return errorResponse('INVALID_EMAIL');
    }

    if (message.includes('already') || message.includes('exists')) {
      return errorResponse('EMAIL_ALREADY_SUBSCRIBED');
    }

    if (message.includes('expired')) {
      return errorResponse('TOKEN_EXPIRED');
    }

    if (message.includes('Mailgun')) {
      return errorResponse('MAILGUN_ERROR');
    }

    // Default to internal server error with generic message
    return errorResponse(
      'INTERNAL_SERVER_ERROR',
      'An unexpected error occurred. Please try again later.',
      { originalError: message }
    );
  }

  return errorResponse('INTERNAL_SERVER_ERROR');
}

/**
 * Validate email format.
 * Returns error response if invalid, null if valid.
 */
export function validateEmail(email: string): ErrorResponse | null {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    return errorResponse('INVALID_EMAIL');
  }

  if (email.length > 255) {
    return errorResponse('INVALID_EMAIL', 'Email is too long (max 255 characters).');
  }

  return null;
}

/**
 * Validate token format (64 hex characters).
 * Returns error response if invalid, null if valid.
 */
export function validateTokenFormat(token: string): ErrorResponse | null {
  const tokenRegex = /^[a-f0-9]{64}$/;

  if (!token || !tokenRegex.test(token)) {
    return errorResponse('TOKEN_INVALID', 'The verification link is invalid.');
  }

  return null;
}

/**
 * Convert API response to Netlify Function response format.
 * Ready to return from handler function.
 */
export function toNetlifyResponse<T>(apiResponse: ApiResponse<T>): {
  statusCode: number;
  body: string;
  headers?: Record<string, string>;
} {
  return {
    statusCode: apiResponse.code,
    body: JSON.stringify(apiResponse),
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  };
}

/**
 * Example handler pattern:
 *
 * ```typescript
 * export async function handler(event) {
 *   try {
 *     // Validate input
 *     const emailError = validateEmail(email);
 *     if (emailError) return toNetlifyResponse(emailError);
 *
 *     // Process request
 *     const result = await processSubscription(email);
 *
 *     // Return success
 *     return toNetlifyResponse(successResponse(result, 201));
 *   } catch (err) {
 *     return toNetlifyResponse(handleError(err));
 *   }
 * }
 * ```
 */
