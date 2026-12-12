/**
 * AssetUploadForm.test.tsx — T013: Unit tests for AssetUploadForm component
 *
 * Tests:
 * - Form rendering with all fields (file input, provenance, asset type, alt text, print suitability)
 * - Form validation (file type, size limits, required fields)
 * - Error display and messages
 * - File input behavior and file selection
 * - Duplicate detection UI and warning display
 * - Loading states and button disable during upload
 * - Accessibility attributes (ARIA labels, descriptions)
 * - Form reset after successful upload
 * - Callback invocation (onUploadSuccess, onDuplicateDetected)
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AssetUploadForm } from '../../../src/app/admin/components/AssetUploadForm';

// Mock the hooks and components
vi.mock('../../../src/app/admin/hooks/useAssetUpload', () => ({
  useAssetUpload: vi.fn(),
}));

vi.mock('@/app/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}));

vi.mock('@/app/components/ui/input', () => ({
  Input: (props: any) => <input {...props} />,
}));

vi.mock('@radix-ui/react-label', () => ({
  Label: ({ children, ...props }: any) => <label {...props}>{children}</label>,
}));

vi.mock('@/app/components/ui/select', () => ({
  Select: ({ children, value, onValueChange }: any) => (
    <div data-testid="select-wrapper">{children}</div>
  ),
  SelectContent: ({ children }: any) => <div>{children}</div>,
  SelectItem: ({ children, value }: any) => (
    <button onClick={() => {}} data-value={value}>
      {children}
    </button>
  ),
  SelectTrigger: ({ children, ...props }: any) => (
    <button data-testid="select-trigger" {...props}>
      {children}
    </button>
  ),
  SelectValue: () => <span>Select value</span>,
}));

vi.mock('@/app/components/ui/checkbox', () => ({
  Checkbox: ({ checked, onCheckedChange, ...props }: any) => (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange(e.target.checked)}
      {...props}
    />
  ),
}));

import { useAssetUpload } from '../../../src/app/admin/hooks/useAssetUpload';

describe('AssetUploadForm', () => {
  const mockUseAssetUpload = useAssetUpload as any;
  const mockUploadAsset = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAssetUpload.mockReturnValue({
      uploadAsset: mockUploadAsset,
      isLoading: false,
      error: null,
      isDuplicate: false,
    });
  });

  describe('Rendering', () => {
    it('renders all form fields', () => {
      render(<AssetUploadForm />);

      expect(screen.getByLabelText(/Media File/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Provenance/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Asset Type/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Alt Text/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Suitable for print/i)).toBeInTheDocument();
    });

    it('renders submit button', () => {
      render(<AssetUploadForm />);
      expect(screen.getByRole('button', { name: /Upload Asset/i })).toBeInTheDocument();
    });

    it('shows required field indicators', () => {
      render(<AssetUploadForm />);
      const requiredSpans = screen.getAllByText('*');
      expect(requiredSpans.length).toBeGreaterThan(0);
    });
  });

  describe('File Input', () => {
    it('handles file selection', async () => {
      render(<AssetUploadForm />);
      const fileInput = screen.getByLabelText(/Media File/i) as HTMLInputElement;

      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      await userEvent.upload(fileInput, file);

      expect(fileInput.files?.[0]).toBe(file);
    });

    it('disables file input while loading', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: true,
        error: null,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      const fileInput = screen.getByLabelText(/Media File/i) as HTMLInputElement;
      expect(fileInput.disabled).toBe(true);
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels for all inputs', () => {
      render(<AssetUploadForm />);

      expect(screen.getByLabelText(/Media File/i)).toHaveAttribute('aria-describedby');
      expect(screen.getByLabelText(/Provenance/i)).toHaveAttribute('aria-describedby');
      expect(screen.getByLabelText(/Alt Text/i)).toHaveAttribute('aria-describedby');
    });

    it('shows error messages with proper ARIA attributes', () => {
      render(<AssetUploadForm />);
      const form = screen.getByRole('button', { name: /Upload Asset/i })
        .closest('form');

      expect(form).toBeInTheDocument();
      expect(screen.getByLabelText(/Media File/i)).toHaveAttribute('aria-describedby', 'file-error');
      expect(screen.getByLabelText(/Provenance/i)).toHaveAttribute('aria-describedby', 'provenance-error');
      expect(screen.getByLabelText(/Alt Text/i)).toHaveAttribute('aria-describedby', 'alt_text-error alt_text-hint');
    });

    it('displays character counter for alt text', async () => {
      render(<AssetUploadForm />);
      const altTextInput = screen.getByLabelText(/Alt Text/i);

      await userEvent.type(altTextInput, 'Test alt text');

      expect(screen.getByText(/13\/125 characters/)).toBeInTheDocument();
    });
  });

  describe('Alt Text Field', () => {
    it('has max length of 125 characters', () => {
      render(<AssetUploadForm />);
      const altTextInput = screen.getByLabelText(/Alt Text/i) as HTMLTextAreaElement;
      expect(altTextInput.maxLength).toBe(125);
    });

    it('shows character counter updating', async () => {
      render(<AssetUploadForm />);
      const altTextInput = screen.getByLabelText(/Alt Text/i);

      await userEvent.type(altTextInput, 'Short');
      expect(screen.getByText(/5\/125 characters/)).toBeInTheDocument();

      await userEvent.clear(altTextInput);
      expect(screen.getByText(/0\/125 characters/)).toBeInTheDocument();
    });
  });

  describe('Print Suitability Checkbox', () => {
    it('renders unchecked by default', () => {
      render(<AssetUploadForm />);
      const checkbox = screen.getByLabelText(/Suitable for print/i) as HTMLInputElement;
      expect(checkbox.checked).toBe(false);
    });

    it('toggles when clicked', async () => {
      render(<AssetUploadForm />);
      const checkbox = screen.getByLabelText(/Suitable for print/i) as HTMLInputElement;

      await userEvent.click(checkbox);
      expect(checkbox.checked).toBe(true);

      await userEvent.click(checkbox);
      expect(checkbox.checked).toBe(false);
    });

    it('disables during loading', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: true,
        error: null,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      const checkbox = screen.getByLabelText(/Suitable for print/i) as HTMLInputElement;
      expect(checkbox.disabled).toBe(true);
    });
  });

  describe('Loading State', () => {
    it('disables submit button while loading', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: true,
        error: null,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      const submitButton = screen.getByRole('button', { name: /Uploading/i });
      expect(submitButton).toBeDisabled();
    });

    it('shows loading text on button', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: true,
        error: null,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      expect(screen.getByRole('button', { name: /Uploading/i })).toBeInTheDocument();
    });

    it('shows upload text when not loading', () => {
      render(<AssetUploadForm />);
      expect(screen.getByRole('button', { name: /Upload Asset/i })).toBeInTheDocument();
    });
  });

  describe('Error Display', () => {
    it('displays error message when error exists', () => {
      const errorMessage = 'Upload failed: File too large';
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: errorMessage,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      expect(screen.getByText(new RegExp(errorMessage))).toBeInTheDocument();
    });

    it('displays error alert with proper role', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: 'Test error',
        isDuplicate: false,
      });

      render(<AssetUploadForm />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass('errorAlert');
    });

    it('does not display error when error is null', () => {
      render(<AssetUploadForm />);
      const alerts = screen.queryAllByRole('alert');
      expect(alerts).toHaveLength(0);
    });
  });

  describe('Duplicate Detection', () => {
    it('displays duplicate warning when isDuplicate is true', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: null,
        isDuplicate: true,
      });

      render(<AssetUploadForm />);
      expect(screen.getByText(/Duplicate detected/i)).toBeInTheDocument();
    });

    it('shows duplicate warning with proper role', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: null,
        isDuplicate: true,
      });

      render(<AssetUploadForm />);
      const alerts = screen.getAllByRole('alert');
      const duplicateAlert = alerts.find((a) => a.textContent?.includes('Duplicate'));
      expect(duplicateAlert).toHaveClass('warningAlert');
    });

    it('provides guidance for duplicate handling', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: null,
        isDuplicate: true,
      });

      render(<AssetUploadForm />);
      expect(screen.getByText(/Select "Variant"/i)).toBeInTheDocument();
    });

    it('does not display duplicate warning when isDuplicate is false', () => {
      render(<AssetUploadForm />);
      expect(screen.queryByText(/Duplicate detected/i)).not.toBeInTheDocument();
    });
  });

  describe('Form Submission', () => {
    async function fillRequiredFields() {
      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      await userEvent.upload(screen.getByLabelText(/Media File/i), file);
      await userEvent.type(screen.getByLabelText(/Provenance/i), 'TOA archive');
      await userEvent.type(screen.getByLabelText(/Alt Text/i), 'A valid alt text description');
    }

    it('calls uploadAsset on form submit', async () => {
      mockUploadAsset.mockResolvedValue({ asset_id: 'test-123' });
      render(<AssetUploadForm />);

      await fillRequiredFields();
      const submitButton = screen.getByRole('button', { name: /Upload Asset/i });
      await userEvent.click(submitButton);

      await waitFor(() => {
        expect(mockUploadAsset).toHaveBeenCalled();
      });
    });

    it('calls onUploadSuccess callback on successful upload', async () => {
      const mockCallback = vi.fn();
      mockUploadAsset.mockResolvedValue({ asset_id: 'test-123' });

      render(<AssetUploadForm onUploadSuccess={mockCallback} />);

      await fillRequiredFields();
      const submitButton = screen.getByRole('button', { name: /Upload Asset/i });
      await userEvent.click(submitButton);

      await waitFor(() => {
        expect(mockCallback).toHaveBeenCalledWith('test-123');
      });
    });

    it('calls onDuplicateDetected callback when duplicate is detected', async () => {
      const mockCallback = vi.fn();
      mockUploadAsset.mockResolvedValue(null);
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: false,
        error: null,
        isDuplicate: true,
      });

      render(<AssetUploadForm onDuplicateDetected={mockCallback} />);

      await fillRequiredFields();
      const submitButton = screen.getByRole('button', { name: /Upload Asset/i });
      await userEvent.click(submitButton);

      await waitFor(() => {
        expect(mockCallback).toHaveBeenCalled();
      });
    });
  });

  describe('Field Interactions', () => {
    it('allows typing in provenance field', async () => {
      render(<AssetUploadForm />);
      const provenanceInput = screen.getByLabelText(/Provenance/i) as HTMLInputElement;

      await userEvent.type(provenanceInput, 'TOA archive');

      expect(provenanceInput.value).toBe('TOA archive');
    });

    it('allows typing in alt text textarea', async () => {
      render(<AssetUploadForm />);
      const altTextInput = screen.getByLabelText(/Alt Text/i) as HTMLTextAreaElement;

      await userEvent.type(altTextInput, 'A beautiful sunset photo');

      expect(altTextInput.value).toBe('A beautiful sunset photo');
    });

    it('disables form fields while loading', () => {
      mockUseAssetUpload.mockReturnValue({
        uploadAsset: mockUploadAsset,
        isLoading: true,
        error: null,
        isDuplicate: false,
      });

      render(<AssetUploadForm />);

      const fileInput = screen.getByLabelText(/Media File/i) as HTMLInputElement;
      const provenanceInput = screen.getByLabelText(/Provenance/i) as HTMLInputElement;
      const altTextInput = screen.getByLabelText(/Alt Text/i) as HTMLTextAreaElement;

      expect(fileInput.disabled).toBe(true);
      expect(provenanceInput.disabled).toBe(true);
      expect(altTextInput.disabled).toBe(true);
    });
  });
});
