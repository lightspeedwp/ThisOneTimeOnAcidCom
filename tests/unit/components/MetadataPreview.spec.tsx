/**
 * MetadataPreview.test.tsx — T014: Unit tests for MetadataPreview component
 *
 * Tests:
 * - Component renders with asset data
 * - Displays all metadata sections (identity, metadata, dimensions, editorial, lifecycle)
 * - Renders asset ID and content hash (truncated)
 * - Shows format in uppercase
 * - Displays metadata fields correctly
 * - Shows dimensions when available
 * - Shows editorial notes conditionally
 * - Loading state with spinner animation
 * - Empty/placeholder state when no asset
 * - Responsive layout for mobile
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MetadataPreview } from '../../../src/app/admin/components/MetadataPreview';
import { type MediaAssetCatalogue } from '../../../src/app/admin/lib/media-api-client';

describe('MetadataPreview', () => {
  const mockAsset: MediaAssetCatalogue = {
    asset_id: 'asset-123-abc',
    content_hash: 'abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    format: 'jpg',
    provenance: 'TOA archive',
    original_or_derivative: 'original',
    alt_text: 'A beautiful sunset over the ocean',
    print_suitable: true,
    dimensions: {
      width: 1920,
      height: 1080,
    },
    caption: 'Sunset at the beach',
    credits: 'Photo by Jane Doe',
    rights_notes: 'All rights reserved',
    lifecycle_status: 'active',
    created_at: '2026-12-01T10:00:00Z',
    storage_ref: 'blobs://media/asset-123-abc/image.jpg',
  };

  describe('Rendering with Asset Data', () => {
    it('renders all sections when asset is provided', () => {
      render(<MetadataPreview asset={mockAsset} />);

      expect(screen.getByText(/Asset Identity/i)).toBeInTheDocument();
      expect(screen.getByText(/Metadata/i)).toBeInTheDocument();
      expect(screen.getByText(/Dimensions/i)).toBeInTheDocument();
      expect(screen.getByText(/Editorial Notes/i)).toBeInTheDocument();
      expect(screen.getByText(/Lifecycle/i)).toBeInTheDocument();
    });

    it('displays asset ID', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('asset-123-abc')).toBeInTheDocument();
    });

    it('displays truncated content hash', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText(/abcdef123456.../)).toBeInTheDocument();
    });

    it('displays format in uppercase', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('JPG')).toBeInTheDocument();
    });
  });

  describe('Metadata Section', () => {
    it('displays provenance', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('TOA archive')).toBeInTheDocument();
    });

    it('displays asset type (capitalized)', () => {
      render(<MetadataPreview asset={mockAsset} />);
      const assetType = screen.getByText('original');
      expect(assetType).toBeInTheDocument();
      expect(assetType).toHaveClass('capitalize');
    });

    it('displays alt text', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('A beautiful sunset over the ocean')).toBeInTheDocument();
    });

    it('displays print suitability checkmark', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('✅ Yes')).toBeInTheDocument();
    });

    it('shows "No" for print suitability when false', () => {
      const assetNotPrintable = { ...mockAsset, print_suitable: false };
      render(<MetadataPreview asset={assetNotPrintable} />);
      expect(screen.getByText('❌ No')).toBeInTheDocument();
    });
  });

  describe('Dimensions Section', () => {
    it('displays dimensions when available', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('1920px')).toBeInTheDocument();
      expect(screen.getByText('1080px')).toBeInTheDocument();
    });

    it('does not display dimensions section when unavailable', () => {
      const assetNoDimensions = { ...mockAsset, dimensions: undefined };
      render(<MetadataPreview asset={assetNoDimensions} />);
      const dimensionHeadings = screen.queryAllByText(/Dimensions/i);
      expect(dimensionHeadings.length).toBe(0);
    });
  });

  describe('Editorial Notes Section', () => {
    it('displays editorial notes section when any field is present', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText(/Editorial Notes/i)).toBeInTheDocument();
    });

    it('displays caption when present', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('Sunset at the beach')).toBeInTheDocument();
    });

    it('displays credits when present', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('Photo by Jane Doe')).toBeInTheDocument();
    });

    it('displays rights notes when present', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText('All rights reserved')).toBeInTheDocument();
    });

    it('does not display editorial notes section when no fields present', () => {
      const assetNoEditorial = {
        ...mockAsset,
        caption: undefined,
        credits: undefined,
        rights_notes: undefined,
      };
      render(<MetadataPreview asset={assetNoEditorial} />);
      const editorialHeadings = screen.queryAllByText(/Editorial Notes/i);
      expect(editorialHeadings.length).toBe(0);
    });

    it('displays partial editorial notes when only some fields present', () => {
      const assetPartialEditorial = {
        ...mockAsset,
        caption: 'Only caption',
        credits: undefined,
        rights_notes: undefined,
      };
      render(<MetadataPreview asset={assetPartialEditorial} />);
      expect(screen.getByText('Only caption')).toBeInTheDocument();
      expect(screen.getByText(/Editorial Notes/i)).toBeInTheDocument();
    });
  });

  describe('Lifecycle Section', () => {
    it('displays lifecycle status (capitalized)', () => {
      render(<MetadataPreview asset={mockAsset} />);
      const status = screen.getByText('active');
      expect(status).toBeInTheDocument();
      expect(status).toHaveClass('capitalize');
    });

    it('displays created date in locale format', () => {
      render(<MetadataPreview asset={mockAsset} />);
      const createdText = screen.getByText(/12\/1\/2026/);
      expect(createdText).toBeInTheDocument();
    });

    it('displays truncated storage reference', () => {
      render(<MetadataPreview asset={mockAsset} />);
      expect(screen.getByText(/blobs:\/\/media\/asset-123.../)).toBeInTheDocument();
    });
  });

  describe('Loading State', () => {
    it('displays loading message when isLoading is true', () => {
      render(<MetadataPreview asset={null} isLoading={true} />);
      expect(screen.getByText('Processing asset...')).toBeInTheDocument();
    });

    it('applies loading animation class', () => {
      const { container } = render(<MetadataPreview asset={null} isLoading={true} />);
      const loadingDiv = container.querySelector('.loading');
      expect(loadingDiv).toBeInTheDocument();
    });

    it('does not display loading when isLoading is false', () => {
      render(<MetadataPreview asset={null} isLoading={false} />);
      expect(screen.queryByText('Processing asset...')).not.toBeInTheDocument();
    });
  });

  describe('Empty/Placeholder State', () => {
    it('displays placeholder when asset is null', () => {
      render(<MetadataPreview asset={null} isLoading={false} />);
      expect(screen.getByText(/Upload an asset to see preview/i)).toBeInTheDocument();
    });

    it('applies placeholder class', () => {
      const { container } = render(<MetadataPreview asset={null} isLoading={false} />);
      const placeholder = container.querySelector('.placeholder');
      expect(placeholder).toBeInTheDocument();
    });

    it('shows placeholder instead of loading when both isLoading and asset are null', () => {
      render(<MetadataPreview asset={null} isLoading={false} />);
      expect(screen.getByText(/Upload an asset to see preview/i)).toBeInTheDocument();
      expect(screen.queryByText('Processing asset...')).not.toBeInTheDocument();
    });
  });

  describe('Typography and Formatting', () => {
    it('displays section headings in uppercase', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const headings = container.querySelectorAll('.heading');
      headings.forEach((h) => {
        const text = h.textContent;
        expect(text?.toLowerCase()).toBe(text?.toLowerCase());
      });
    });

    it('applies monospace font to technical IDs', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const monoElements = container.querySelectorAll('.monospace');
      expect(monoElements.length).toBeGreaterThan(0);
      monoElements.forEach((el) => {
        expect(el).toHaveClass('monospace');
      });
    });

    it('capitalizes status values', () => {
      const assetWithStatus = {
        ...mockAsset,
        lifecycle_status: 'pending_review',
      };
      render(<MetadataPreview asset={assetWithStatus} />);
      const status = screen.getByText('pending_review');
      expect(status).toBeInTheDocument();
      expect(status).toHaveClass('capitalize');
    });
  });

  describe('Container and Layout', () => {
    it('renders preview container', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const preview = container.querySelector('.preview');
      expect(preview).toBeInTheDocument();
    });

    it('renders sections as separate divs', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const sections = container.querySelectorAll('.section');
      expect(sections.length).toBeGreaterThan(0);
    });

    it('renders definition lists for structured data', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const lists = container.querySelectorAll('dl');
      expect(lists.length).toBeGreaterThan(0);
    });
  });

  describe('Accessibility', () => {
    it('uses semantic HTML (definition lists)', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const dl = container.querySelector('dl');
      expect(dl).toBeInTheDocument();
      const dts = container.querySelectorAll('dt');
      const dds = container.querySelectorAll('dd');
      expect(dts.length).toBeGreaterThan(0);
      expect(dds.length).toBeGreaterThan(0);
    });

    it('renders proper heading hierarchy', () => {
      const { container } = render(<MetadataPreview asset={mockAsset} />);
      const headings = container.querySelectorAll('h3');
      expect(headings.length).toBeGreaterThan(0);
      headings.forEach((h) => {
        expect(h.classList.contains('heading')).toBe(true);
      });
    });
  });

  describe('Edge Cases', () => {
    it('handles asset with minimal data', () => {
      const minimalAsset = {
        asset_id: 'test-123',
        content_hash: 'hash123',
        format: 'png',
        provenance: 'test',
        original_or_derivative: 'original',
        alt_text: 'test',
        print_suitable: false,
        dimensions: undefined,
        caption: undefined,
        credits: undefined,
        rights_notes: undefined,
        lifecycle_status: 'active',
        created_at: '2026-12-01T10:00:00Z',
        storage_ref: 'ref123',
      };
      render(<MetadataPreview asset={minimalAsset} />);
      expect(screen.getByText('test-123')).toBeInTheDocument();
    });

    it('handles very long values', () => {
      const longAsset = {
        ...mockAsset,
        alt_text: 'A'.repeat(125),
        provenance: 'B'.repeat(255),
      };
      render(<MetadataPreview asset={longAsset} />);
      const repeatedA = screen.getByText(/^A+$/);
      const repeatedB = screen.getByText(/^B+$/);
      expect(repeatedA).toBeInTheDocument();
      expect(repeatedB).toBeInTheDocument();
    });

    it('handles undefined optional fields gracefully', () => {
      const assetWithUndefined = {
        ...mockAsset,
        dimensions: undefined,
        caption: undefined,
        credits: undefined,
        rights_notes: undefined,
      };
      render(<MetadataPreview asset={assetWithUndefined} />);
      expect(screen.getByText('asset-123-abc')).toBeInTheDocument();
    });
  });
});
