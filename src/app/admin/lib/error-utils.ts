/**
 * Error utilities for media upload workflow
 * Classifies and provides user-friendly messages for upload errors
 */

export type ErrorType =
  | 'validation'
  | 'file_too_large'
  | 'invalid_file_type'
  | 'duplicate'
  | 'network'
  | 'storage'
  | 'unknown';

export interface ClassifiedError {
  type: ErrorType;
  message: string;
  userMessage: string;
  actionable?: string;
  retry?: boolean;
}

export function classifyError(error: unknown): ClassifiedError {
  const message = error instanceof Error ? error.message : String(error);
  const lowerMessage = message.toLowerCase();

  // File size errors
  if (
    lowerMessage.includes('50mb') ||
    lowerMessage.includes('too large') ||
    lowerMessage.includes('size limit')
  ) {
    return {
      type: 'file_too_large',
      message,
      userMessage: 'File is too large.',
      actionable: 'Maximum file size is 50 MB.',
      retry: true,
    };
  }

  // File type errors
  if (
    lowerMessage.includes('file type') ||
    lowerMessage.includes('supported') ||
    lowerMessage.includes('mime')
  ) {
    return {
      type: 'invalid_file_type',
      message,
      userMessage: 'File type not supported.',
      actionable: 'Supported types: JPEG, PNG, WebP, SVG, GIF, MP4, WebM, PDF.',
      retry: true,
    };
  }

  // Validation errors (provenance, alt text, etc.)
  if (
    lowerMessage.includes('provenance') ||
    lowerMessage.includes('alt text') ||
    lowerMessage.includes('characters')
  ) {
    return {
      type: 'validation',
      message,
      userMessage: 'Please check your input.',
      actionable: message,
      retry: true,
    };
  }

  // Duplicate detection (check before storage to avoid false positives)
  if (
    lowerMessage.includes('duplicate') ||
    lowerMessage.includes('already exists')
  ) {
    return {
      type: 'duplicate',
      message,
      userMessage: 'This asset appears to be a duplicate.',
      actionable: 'Select "Variant" to create a new entry for this asset.',
      retry: false,
    };
  }

  // Network/connectivity errors (check before storage, as it's more specific)
  if (
    lowerMessage.includes('network') ||
    lowerMessage.includes('fetch') ||
    lowerMessage.includes('timeout') ||
    lowerMessage.includes('connection')
  ) {
    return {
      type: 'network',
      message,
      userMessage: 'Network connection issue.',
      actionable: 'Check your connection and try again.',
      retry: true,
    };
  }

  // Storage/server errors
  if (
    lowerMessage.includes('500') ||
    lowerMessage.includes('server') ||
    (lowerMessage.includes('storage') && !lowerMessage.includes('network'))
  ) {
    return {
      type: 'storage',
      message,
      userMessage: 'Storage service error.',
      actionable: 'Please try again in a moment.',
      retry: true,
    };
  }

  // Unknown error
  return {
    type: 'unknown',
    message,
    userMessage: 'Upload failed.',
    actionable: message,
    retry: true,
  };
}

export function getToastOptions(errorType: ErrorType) {
  const baseOptions = {
    duration: 5000,
    closeButton: true,
  };

  return {
    ...baseOptions,
    position: 'bottom-right' as const,
    icon: getErrorIcon(errorType),
  };
}

function getErrorIcon(errorType: ErrorType): string {
  switch (errorType) {
    case 'file_too_large':
      return '📦';
    case 'invalid_file_type':
      return '🔧';
    case 'duplicate':
      return '⚠️';
    case 'network':
      return '🌐';
    case 'storage':
      return '💾';
    default:
      return '❌';
  }
}
