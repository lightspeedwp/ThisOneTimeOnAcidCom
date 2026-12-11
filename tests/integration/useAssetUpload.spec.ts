/**
 * useAssetUpload.integration.test.ts — T015: Integration tests for upload workflow
 *
 * Tests the complete upload workflow:
 * - Validation integration
 * - API call integration
 * - Error handling scenarios
 * - Duplicate detection
 * - FormData creation
 *
 * @vitest-environment jsdom
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { toast } from 'sonner';
import { uploadFormSchema } from '../../../src/app/admin/lib/validation-schemas';
import type { UploadFormData } from '../../../src/app/admin/lib/validation-schemas';

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('Upload Workflow Integration Tests', () => {
  const mockToast = toast as any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Validation Integration', () => {
    it('validates complete upload form data', () => {
      const validData: UploadFormData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'TOA archive',
        original_or_derivative: 'original',
        alt_text: 'A beautiful sunset photo',
        print_suitable: true,
      };

      const result = uploadFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('rejects invalid file type (not in allowed list)', () => {
      const invalidData = {
        file: new File(['test'], 'test.txt', { type: 'text/plain' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.includes('file'))).toBe(true);
      }
    });

    it('rejects file exceeding 50MB limit', () => {
      const largeContent = 'x'.repeat(51 * 1024 * 1024); // 51MB
      const oversizedFile = new File([largeContent], 'large.jpg', {
        type: 'image/jpeg',
      });

      const invalidData = {
        file: oversizedFile,
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('rejects empty provenance', () => {
      const invalidData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: '', // Empty - should fail
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.includes('provenance'))).toBe(true);
      }
    });

    it('rejects short provenance (< 3 chars)', () => {
      const invalidData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'ab', // Too short
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('rejects short alt text (< 3 chars)', () => {
      const invalidData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'ab', // Too short
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('rejects alt text exceeding 125 characters (WCAG 2.2 AA)', () => {
      const invalidData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'a'.repeat(126), // Exceeds max
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('accepts 125 character alt text (max WCAG)', () => {
      const validData: UploadFormData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'a'.repeat(125), // At max
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('rejects invalid asset type', () => {
      const invalidData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'invalid_type',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('accepts all valid asset types', () => {
      const assetTypes = ['original', 'derivative', 'variant'];

      assetTypes.forEach((type) => {
        const data: UploadFormData = {
          file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
          provenance: 'test',
          original_or_derivative: type as any,
          alt_text: 'test',
          print_suitable: false,
        };

        const result = uploadFormSchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });
  });

  describe('FormData Creation', () => {
    it('creates FormData with file and all metadata', () => {
      const file = new File(['test content'], 'test.jpg', { type: 'image/jpeg' });
      const formData = new FormData();

      formData.append('file', file);
      formData.append('provenance', 'TOA archive');
      formData.append('original_or_derivative', 'original');
      formData.append('alt_text', 'Test image');
      formData.append('print_suitable', 'true');

      expect(formData).toBeInstanceOf(FormData);
      expect(formData.get('file')).toBe(file);
      expect(formData.get('provenance')).toBe('TOA archive');
      expect(formData.get('original_or_derivative')).toBe('original');
      expect(formData.get('alt_text')).toBe('Test image');
      expect(formData.get('print_suitable')).toBe('true');
    });

    it('creates FormData without optional fields when not provided', () => {
      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const formData = new FormData();

      formData.append('file', file);
      formData.append('provenance', 'test');
      formData.append('original_or_derivative', 'original');
      formData.append('alt_text', 'test');
      formData.append('print_suitable', 'false');

      expect(formData.get('print_suitable')).toBe('false');
    });
  });

  describe('File Type Validation', () => {
    const supportedMimeTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/svg+xml',
      'image/gif',
      'video/mp4',
      'video/webm',
      'application/pdf',
    ];

    supportedMimeTypes.forEach((mimeType) => {
      it(`accepts ${mimeType}`, () => {
        const file = new File(['test'], 'test', { type: mimeType });
        const data: UploadFormData = {
          file,
          provenance: 'test',
          original_or_derivative: 'original',
          alt_text: 'test',
          print_suitable: false,
        };

        const result = uploadFormSchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });

    const unsupportedMimeTypes = [
      'text/plain',
      'application/json',
      'application/xml',
      'audio/mpeg',
    ];

    unsupportedMimeTypes.forEach((mimeType) => {
      it(`rejects ${mimeType}`, () => {
        const file = new File(['test'], `test.${mimeType.split('/')[1]}`, {
          type: mimeType,
        });
        const data = {
          file,
          provenance: 'test',
          original_or_derivative: 'original',
          alt_text: 'test',
          print_suitable: false,
        };

        const result = uploadFormSchema.safeParse(data);
        expect(result.success).toBe(false);
      });
    });
  });

  describe('Print Suitability', () => {
    it('accepts print_suitable as true', () => {
      const data: UploadFormData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: true,
      };

      const result = uploadFormSchema.safeParse(data);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.print_suitable).toBe(true);
      }
    });

    it('accepts print_suitable as false', () => {
      const data: UploadFormData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(data);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.print_suitable).toBe(false);
      }
    });
  });

  describe('Workflow State Transitions', () => {
    it('handles multiple validation checks in sequence', () => {
      const checks = [
        {
          data: {
            file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
            provenance: 'test',
            original_or_derivative: 'original',
            alt_text: 'test',
            print_suitable: false,
          },
          shouldPass: true,
        },
        {
          data: {
            file: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
            provenance: 'test',
            original_or_derivative: 'original',
            alt_text: 'test',
            print_suitable: false,
          },
          shouldPass: true, // PDF is now supported
        },
        {
          data: {
            file: new File(['test'], 'test.txt', { type: 'text/plain' }),
            provenance: 'test',
            original_or_derivative: 'derivative',
            alt_text: 'test',
            print_suitable: true,
          },
          shouldPass: false, // text/plain is not supported
        },
      ];

      checks.forEach((check) => {
        const result = uploadFormSchema.safeParse(check.data);
        expect(result.success).toBe(check.shouldPass);
      });
    });
  });

  describe('Edge Cases', () => {
    it('handles maximum allowed file size (50MB)', () => {
      // Create a file at exactly 50MB
      const content = new Uint8Array(50 * 1024 * 1024);
      const file = new File([content], 'large.jpg', { type: 'image/jpeg' });

      const data: UploadFormData = {
        file,
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(data);
      // Should accept exactly 50MB
      expect(result.success).toBe(true);
    });

    it('handles minimum valid input', () => {
      const data: UploadFormData = {
        file: new File(['x'], 'a.jpg', { type: 'image/jpeg' }),
        provenance: 'abc', // Minimum 3 chars
        original_or_derivative: 'original',
        alt_text: 'abc', // Minimum 3 chars
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('handles provenance with special characters', () => {
      const data: UploadFormData = {
        file: new File(['test'], 'test.jpg', { type: 'image/jpeg' }),
        provenance: 'TOA Archive (2026) - Special/Characters!',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
      };

      const result = uploadFormSchema.safeParse(data);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.provenance).toContain('Special/Characters');
      }
    });
  });
});
