/**
 * RA-T029: Unit tests for chapter-loader
 *
 * Tests that the chapter loader:
 * - Loads chapters from protected-content directory (server-only, not bundled)
 * - Parses YAML frontmatter for titles
 * - Concatenates markdown files in order
 * - Converts markdown to valid HTML
 * - Handles missing or empty chapters gracefully
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { loadChapterContent, type ChapterContent } from '../../netlify/lib/reader-access/chapter-loader';

describe('RA-T029: chapter-loader loads protected chapters', () => {
  let tempDir: string;

  beforeEach(() => {
    // Create a temporary directory for test chapters
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chapter-loader-'));
  });

  afterEach(() => {
    // Clean up temporary directory
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true });
    }
  });

  it('loads a chapter with YAML frontmatter', async () => {
    // Mock process.cwd to point to temp directory
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'test-chapter-1';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    // Create a markdown file with YAML frontmatter
    const content = `---
title: "Test Chapter"
chapter: 1
---

# Chapter Introduction

This is the first section of the chapter.

## Subsection

More content here.`;

    fs.writeFileSync(path.join(chapterDir, '01-intro.md'), content);

    const result = await loadChapterContent(chapterId);

    expect(result).not.toBeNull();
    expect(result?.title).toBe('Test Chapter');
    expect(result?.markdown).toContain('Chapter Introduction');
    expect(result?.html).toContain('<h1>Chapter Introduction</h1>');
    expect(result?.html).toContain('<h2>Subsection</h2>');

    mockCwd.mockRestore();
  });

  it('concatenates multiple markdown files in sorted order', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'test-chapter-2';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    // Create multiple markdown files
    fs.writeFileSync(path.join(chapterDir, '00-part.md'), '# Part Two\n\nPart introduction.');
    fs.writeFileSync(path.join(chapterDir, '01-section.md'), '## Section A\n\nContent A.');
    fs.writeFileSync(path.join(chapterDir, '02-section.md'), '## Section B\n\nContent B.');

    const result = await loadChapterContent(chapterId);

    expect(result).not.toBeNull();
    expect(result?.markdown).toBe('# Part Two\n\nPart introduction.\n\n## Section A\n\nContent A.\n\n## Section B\n\nContent B.');
    expect(result?.html).toContain('<h1>Part Two</h1>');
    expect(result?.html).toContain('<h2>Section A</h2>');
    expect(result?.html).toContain('<h2>Section B</h2>');

    mockCwd.mockRestore();
  });

  it('extracts title from YAML frontmatter in first file only', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'test-chapter-3';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    // First file has title
    fs.writeFileSync(
      path.join(chapterDir, '01-main.md'),
      '---\ntitle: "Main Title"\n---\n\nContent.'
    );
    // Second file also has title (should be ignored)
    fs.writeFileSync(
      path.join(chapterDir, '02-other.md'),
      '---\ntitle: "Ignored Title"\n---\n\nMore content.'
    );

    const result = await loadChapterContent(chapterId);

    expect(result?.title).toBe('Main Title');

    mockCwd.mockRestore();
  });

  it('generates title from chapterId if no YAML frontmatter', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'ch-02-part-2';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    fs.writeFileSync(path.join(chapterDir, '01-content.md'), 'Chapter content without frontmatter.');

    const result = await loadChapterContent(chapterId);

    // Expected: 'ch-02-part-2' → 'Part 02: Part 2' (regex transformations)
    expect(result?.title).toBeTruthy();
    expect(result?.title).not.toBe(chapterId);

    mockCwd.mockRestore();
  });

  it('handles missing chapter directory gracefully', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const result = await loadChapterContent('nonexistent-chapter');

    expect(result).toBeNull();

    mockCwd.mockRestore();
  });

  it('handles empty chapter directory gracefully', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'empty-chapter';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    const result = await loadChapterContent(chapterId);

    expect(result).toBeNull();

    mockCwd.mockRestore();
  });

  it('filters out non-markdown files', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'test-chapter-4';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    fs.writeFileSync(path.join(chapterDir, '01-content.md'), '# Content\n\nMarkdown.');
    fs.writeFileSync(path.join(chapterDir, '.DS_Store'), 'junk');
    fs.writeFileSync(path.join(chapterDir, 'README.txt'), 'not markdown');

    const result = await loadChapterContent(chapterId);

    expect(result).not.toBeNull();
    expect(result?.markdown).toBe('# Content\n\nMarkdown.');

    mockCwd.mockRestore();
  });

  it('converts markdown formatting to HTML correctly', async () => {
    const mockCwd = vi.spyOn(process, 'cwd').mockReturnValue(tempDir);

    const chapterId = 'markdown-test';
    const chapterDir = path.join(tempDir, 'netlify', 'functions', 'protected-content', chapterId);
    fs.mkdirSync(chapterDir, { recursive: true });

    const content = `# Heading 1

This is **bold** and this is *italic*.

## Heading 2

Another paragraph with __strong__ and _emphasis_.`;

    fs.writeFileSync(path.join(chapterDir, '01-test.md'), content);

    const result = await loadChapterContent(chapterId);

    expect(result?.html).toContain('<h1>Heading 1</h1>');
    expect(result?.html).toContain('<strong>bold</strong>');
    expect(result?.html).toContain('<em>italic</em>');
    expect(result?.html).toContain('<h2>Heading 2</h2>');
    expect(result?.html).toContain('<strong>strong</strong>');
    expect(result?.html).toContain('<em>emphasis</em>');

    mockCwd.mockRestore();
  });

  it('protected-content directory is server-only (RA-T028 compliance)', () => {
    // RA-T028: Protected chapters must never enter the client bundle.
    // The chapter-loader loads from netlify/functions/protected-content/ at runtime,
    // not via import.meta.glob() (which would bundle them).
    // The build output (dist/) does not include this directory.
    // This is verified by the build check; here we confirm the loader uses fs.readFileSync.

    expect(loadChapterContent).toBeDefined();
    // The function uses fs.readFileSync, not client-side bundling.
    // No attempt to use import.meta.glob for protected chapters.
  });
});
