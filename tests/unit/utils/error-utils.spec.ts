/**
 * Tests for error-utils — T021: Error Boundaries
 * Verifies error classification and user-friendly messaging
 */

import { describe, it, expect } from 'vitest';
import { classifyError, getToastOptions, type ErrorType } from '../../../src/app/admin/lib/error-utils';

describe('classifyError', () => {
  describe('File size errors', () => {
    it('classifies "50MB" error as file_too_large', () => {
      const error = new Error('File exceeds 50MB limit');
      const classified = classifyError(error);

      expect(classified.type).toBe('file_too_large');
      expect(classified.userMessage).toContain('File is too large');
      expect(classified.actionable).toContain('50 MB');
      expect(classified.retry).toBe(true);
    });

    it('classifies "size limit" error as file_too_large', () => {
      const error = new Error('File size limit exceeded');
      const classified = classifyError(error);

      expect(classified.type).toBe('file_too_large');
      expect(classified.retry).toBe(true);
    });
  });

  describe('File type errors', () => {
    it('classifies "File type" error as invalid_file_type', () => {
      const error = new Error('File type not supported');
      const classified = classifyError(error);

      expect(classified.type).toBe('invalid_file_type');
      expect(classified.userMessage).toContain('File type not supported');
      expect(classified.actionable).toContain('JPEG');
      expect(classified.retry).toBe(true);
    });

    it('lists all supported file types in actionable message', () => {
      const error = new Error('Unsupported MIME type');
      const classified = classifyError(error);

      expect(classified.actionable).toContain('PNG');
      expect(classified.actionable).toContain('WebP');
      expect(classified.actionable).toContain('SVG');
      expect(classified.actionable).toContain('GIF');
      expect(classified.actionable).toContain('MP4');
      expect(classified.actionable).toContain('WebM');
      expect(classified.actionable).toContain('PDF');
    });
  });

  describe('Validation errors', () => {
    it('classifies provenance error as validation', () => {
      const error = new Error('Provenance must be at least 3 characters');
      const classified = classifyError(error);

      expect(classified.type).toBe('validation');
      expect(classified.userMessage).toContain('Please check your input');
      expect(classified.retry).toBe(true);
    });

    it('classifies alt text error as validation', () => {
      const error = new Error('Alt text must be less than 125 characters');
      const classified = classifyError(error);

      expect(classified.type).toBe('validation');
      expect(classified.actionable).toContain('125');
    });

    it('includes original error message in actionable field', () => {
      const errorMsg = 'Alt text must be less than 125 characters (WCAG)';
      const error = new Error(errorMsg);
      const classified = classifyError(error);

      expect(classified.actionable).toContain(errorMsg);
    });
  });

  describe('Duplicate detection', () => {
    it('classifies "duplicate" error as duplicate', () => {
      const error = new Error('Duplicate asset detected');
      const classified = classifyError(error);

      expect(classified.type).toBe('duplicate');
      expect(classified.userMessage).toContain('duplicate');
      expect(classified.actionable).toContain('Variant');
      expect(classified.retry).toBe(false);
    });

    it('classifies "already exists" as duplicate', () => {
      const error = new Error('Asset already exists');
      const classified = classifyError(error);

      expect(classified.type).toBe('duplicate');
      expect(classified.retry).toBe(false);
    });

    it('provides variant selection guidance', () => {
      const error = new Error('This asset is a duplicate');
      const classified = classifyError(error);

      expect(classified.actionable).toContain('Variant');
      expect(classified.actionable).toContain('new entry');
    });
  });

  describe('Network errors', () => {
    it('classifies network connectivity error', () => {
      const error = new Error('Network request failed');
      const classified = classifyError(error);

      expect(classified.type).toBe('network');
      expect(classified.userMessage).toContain('Network');
      expect(classified.actionable).toContain('connection');
      expect(classified.retry).toBe(true);
    });

    it('classifies fetch error as network', () => {
      const error = new Error('fetch failed: timeout');
      const classified = classifyError(error);

      expect(classified.type).toBe('network');
      expect(classified.retry).toBe(true);
    });

    it('classifies timeout as network', () => {
      const error = new Error('Request timeout after 30s');
      const classified = classifyError(error);

      expect(classified.type).toBe('network');
    });
  });

  describe('Storage errors', () => {
    it('classifies 500 error as storage', () => {
      const error = new Error('500 Internal Server Error');
      const classified = classifyError(error);

      expect(classified.type).toBe('storage');
      expect(classified.userMessage).toContain('Storage service error');
      expect(classified.retry).toBe(true);
    });

    it('classifies server error as storage', () => {
      const error = new Error('Server error: storage unavailable');
      const classified = classifyError(error);

      expect(classified.type).toBe('storage');
    });

    it('provides retry guidance for storage errors', () => {
      const error = new Error('Storage service temporarily unavailable');
      const classified = classifyError(error);

      expect(classified.actionable).toContain('try again');
    });
  });

  describe('Unknown errors', () => {
    it('classifies unrecognized error as unknown', () => {
      const error = new Error('Something unexpected happened');
      const classified = classifyError(error);

      expect(classified.type).toBe('unknown');
      expect(classified.userMessage).toContain('Upload failed');
      expect(classified.retry).toBe(true);
    });

    it('handles Error objects', () => {
      const error = new Error('Any error message');
      const classified = classifyError(error);

      expect(classified.message).toBe('Any error message');
      expect(classified.userMessage).toBeDefined();
    });

    it('handles non-Error objects', () => {
      const classified = classifyError('String error');

      expect(classified.message).toBe('String error');
      expect(classified.type).toBe('unknown');
    });

    it('handles null and undefined', () => {
      const classifiedNull = classifyError(null);
      const classifiedUndefined = classifyError(undefined);

      expect(classifiedNull.type).toBe('unknown');
      expect(classifiedUndefined.type).toBe('unknown');
    });
  });
});

describe('getToastOptions', () => {
  it('returns options with correct duration', () => {
    const options = getToastOptions('file_too_large');

    expect(options.duration).toBe(5000);
    expect(options.closeButton).toBe(true);
  });

  it('returns bottom-right position', () => {
    const options = getToastOptions('network');

    expect(options.position).toBe('bottom-right');
  });

  it('provides emoji icon for file_too_large', () => {
    const options = getToastOptions('file_too_large');

    expect(options.icon).toBe('📦');
  });

  it('provides emoji icon for invalid_file_type', () => {
    const options = getToastOptions('invalid_file_type');

    expect(options.icon).toBe('🔧');
  });

  it('provides emoji icon for duplicate', () => {
    const options = getToastOptions('duplicate');

    expect(options.icon).toBe('⚠️');
  });

  it('provides emoji icon for network', () => {
    const options = getToastOptions('network');

    expect(options.icon).toBe('🌐');
  });

  it('provides emoji icon for storage', () => {
    const options = getToastOptions('storage');

    expect(options.icon).toBe('💾');
  });

  it('provides emoji icon for unknown', () => {
    const options = getToastOptions('unknown');

    expect(options.icon).toBe('❌');
  });

  it('provides emoji icon for validation', () => {
    const options = getToastOptions('validation');

    expect(options.icon).toBe('❌');
  });
});
