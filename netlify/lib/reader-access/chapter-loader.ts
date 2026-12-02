/**
 * @fileoverview Load chapter content from protected-content directory
 * RA-T060: Real Manuscript Delivery
 *
 * Loads and compiles markdown chapter files into HTML and returns both formats.
 * Chapters are organized in directories: protected-content/{chapterId}/*.md
 */

import fs from 'fs';
import path from 'path';

// Simple markdown to HTML compiler (basic implementation)
function markdownToHtml(markdown: string): string {
  let html = markdown;

  // Headers
  html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');

  // Paragraphs - wrap lines in <p> tags
  html = html
    .split('\n\n')
    .map((para) => {
      // Skip if already wrapped in tags
      if (para.match(/^<[hpu]/)) return para;
      return para.trim() ? `<p>${para.trim()}</p>` : '';
    })
    .join('\n');

  // Line breaks within paragraphs
  html = html.replace(/\n(?!<)/g, '<br>\n');

  return html;
}

export interface ChapterContent {
  html: string;
  markdown: string;
  title: string;
}

/**
 * Load chapter content from protected-content directory.
 * Reads all .md files in the chapter directory, concatenates them,
 * and returns both markdown and compiled HTML.
 * Skips YAML front matter in files.
 */
export async function loadChapterContent(chapterId: string): Promise<ChapterContent | null> {
  try {
    // Protected content is in netlify/functions/protected-content/{chapterId}/
    const contentDir = path.join(process.cwd(), 'netlify', 'functions', 'protected-content', chapterId);

    // Check if directory exists
    if (!fs.existsSync(contentDir)) {
      return null;
    }

    // Read all markdown files in the chapter directory, sorted by name
    const files = fs
      .readdirSync(contentDir)
      .filter((f) => f.endsWith('.md'))
      .sort();

    if (files.length === 0) {
      return null;
    }

    // Concatenate all markdown files, extracting title from first file's YAML
    let markdown = '';
    let title = chapterId
      .replace('ch-', 'Part ')
      .replace(/-part-/, ': Part ')
      .replace(/-/g, ' ');

    for (let i = 0; i < files.length; i++) {
      const filePath = path.join(contentDir, files[i]);
      let content = fs.readFileSync(filePath, 'utf-8');

      // Extract title from first file's YAML front matter if present
      if (i === 0) {
        const yamlMatch = content.match(/^---\n([\s\S]*?)\n---/);
        if (yamlMatch) {
          const titleMatch = yamlMatch[1].match(/^title:\s*(.+?)$/m);
          if (titleMatch) {
            title = titleMatch[1].trim().replace(/^["']|["']$/g, '');
          }
        }
      }

      // Strip YAML front matter from content
      content = content.replace(/^---\n[\s\S]*?\n---\n/, '');

      if (markdown) markdown += '\n\n';
      markdown += content;
    }

    // Compile to HTML
    const html = markdownToHtml(markdown);

    return { html, markdown, title };
  } catch (err) {
    console.error('Error loading chapter content:', {
      chapterId,
      error: err instanceof Error ? err.message : 'Unknown error',
    });
    return null;
  }
}
