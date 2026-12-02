/**
 * Search index types and schema.
 * Defines full-text search, facets, and ranking for asset discovery.
 */

import { z } from 'zod';

/**
 * Individual search index entry for a single asset.
 * Contains both searchable fields and facet data for navigation.
 */
export const SearchIndexEntrySchema = z.object({
  assetId: z.string().min(1, 'Asset ID required'),
  // Searchable fields (concatenated for FTS)
  searchText: z.string().default(''),
  // Individual fields for ranking
  filename: z.string(),
  caption: z.string(),
  credits: z.string(),
  // Facet fields for filtering
  type: z.string(),
  status: z.enum(['draft', 'published', 'retired']),
  usages: z.array(z.string()),
  // Metadata for ranking/sorting
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  relevanceScore: z.number().nonnegative().default(0),
});

export type SearchIndexEntry = z.infer<typeof SearchIndexEntrySchema>;

/**
 * Search query parameters for filtering and finding assets.
 */
export const SearchQuerySchema = z.object({
  query: z.string().optional().describe('Full-text search query'),
  status: z.enum(['draft', 'published', 'retired']).optional(),
  type: z.string().optional(),
  usage: z.string().optional(),
  limit: z.number().int().positive().max(100).default(20),
  offset: z.number().int().nonnegative().default(0),
});

export type SearchQuery = z.infer<typeof SearchQuerySchema>;

/**
 * Search result with ranking and hit details.
 */
export const SearchResultSchema = z.object({
  assetId: z.string(),
  filename: z.string(),
  relevanceScore: z.number(),
  highlights: z.array(z.string()).optional().describe('Query term highlights'),
  type: z.string(),
  status: z.enum(['draft', 'published', 'retired']),
});

export type SearchResult = z.infer<typeof SearchResultSchema>;

/**
 * Search results page with pagination and facets.
 */
export const SearchResultsPageSchema = z.object({
  results: z.array(SearchResultSchema),
  total: z.number(),
  offset: z.number(),
  limit: z.number(),
  hasMore: z.boolean(),
  facets: z.object({
    types: z.array(z.object({ value: z.string(), count: z.number() })),
    statuses: z.array(z.object({ value: z.string(), count: z.number() })),
    usages: z.array(z.object({ value: z.string(), count: z.number() })),
  }),
});

export type SearchResultsPage = z.infer<typeof SearchResultsPageSchema>;

/**
 * Index statistics for monitoring and diagnostics.
 */
export const IndexStatsSchema = z.object({
  totalAssets: z.number(),
  indexedAssets: z.number(),
  lastUpdated: z.string().datetime(),
  avgRelevanceScore: z.number().nonnegative(),
  indexHealth: z.number().min(0).max(1).describe('Ratio of indexed to total assets'),
});

export type IndexStats = z.infer<typeof IndexStatsSchema>;

/**
 * Text tokenization and normalization for search.
 * Converts raw text to searchable tokens.
 */
export const TextTokenizerSchema = z.object({
  lowercase: z.boolean().default(true),
  removeStopwords: z.boolean().default(true),
  stemming: z.boolean().default(false), // Phase 2d enhancement
  minTokenLength: z.number().int().nonnegative().default(2),
});

export type TextTokenizer = z.infer<typeof TextTokenizerSchema>;

/**
 * Tokenize text for indexing.
 * Phase 2c uses simple whitespace/punctuation splitting.
 * Phase 2d will add stemming and stop-word removal.
 */
export function tokenizeText(text: string, options?: Partial<TextTokenizer>): string[] {
  const config = TextTokenizerSchema.parse(options ?? {});

  // Normalize text
  let normalized = config.lowercase ? text.toLowerCase() : text;

  // Split on whitespace and punctuation
  const tokens = normalized
    .split(/[\s\-_.!?,;:'"()\[\]{}]+/)
    .filter((token) => token.length >= config.minTokenLength);

  // Phase 2d: Add stemming if enabled
  // Phase 2d: Add stop-word removal if enabled

  return tokens;
}

/**
 * Calculate BM25-style relevance score for a match.
 * Phase 2c uses a simplified scoring: exact match > prefix match > contains.
 * Phase 2d will implement full BM25 with document/field length normalization.
 */
export function calculateRelevanceScore(
  query: string,
  documentText: string,
  fieldType: 'filename' | 'caption' | 'credits' = 'caption',
): number {
  const queryLower = query.toLowerCase();
  const docLower = documentText.toLowerCase();

  // Exact match (highest score)
  if (docLower === queryLower) return 100;

  // Exact word match (high score)
  const words = docLower.split(/\s+/);
  if (words.includes(queryLower)) return 80;

  // Prefix match (medium score)
  if (docLower.startsWith(queryLower)) return 60;

  // Substring match (lower score)
  if (docLower.includes(queryLower)) {
    // Weight filename more heavily
    return fieldType === 'filename' ? 40 : 20;
  }

  // No match
  return 0;
}

/**
 * Combine relevance scores from multiple fields.
 * Weights: filename > caption > credits
 */
export function combineRelevanceScores(scores: {
  filename?: number;
  caption?: number;
  credits?: number;
}): number {
  const filenameScore = (scores.filename ?? 0) * 3; // Highest weight
  const captionScore = (scores.caption ?? 0) * 2; // Medium weight
  const creditsScore = (scores.credits ?? 0) * 1; // Lowest weight

  return Math.min(100, filenameScore + captionScore + creditsScore);
}
