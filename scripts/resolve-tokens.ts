#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

interface TokenDefinition {
  name: string;
  slug: string;
  value: string;
  category: string;
  wcagLevel?: 'AA' | 'AAA';
  contrastRatio?: number;
}

interface ResolvedToken {
  name: string;
  slug: string;
  value: string;
  resolvedValue: string; // Computed RGB or final value
  category: string;
  variants?: {
    hover?: string;
    active?: string;
    focus?: string;
    disabled?: string;
  };
  lightDarkPair?: {
    light: string;
    dark: string;
  };
  wcagCompliance?: {
    aa: boolean;
    aaa: boolean;
  };
}

interface ResolutionReport {
  timestamp: string;
  summary: {
    totalTokens: number;
    resolved: number;
    errors: number;
    circularReferences: number;
  };
  tokens: ResolvedToken[];
  errors: Array<{ token: string; error: string }>;
  circularRefs: Array<{ chain: string[] }>;
}

class TokenResolver {
  private tokens: Map<string, TokenDefinition> = new Map();
  private resolved: Map<string, ResolvedToken> = new Map();
  private resolutionStack: Set<string> = new Set();
  private schema: any = {};

  constructor() {
    this.loadSchema();
    this.loadTokensFromSchema();
  }

  private loadSchema(): void {
    try {
      const schemaPath = path.resolve('config/design-tokens.schema.json');
      if (fs.existsSync(schemaPath)) {
        this.schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
      }
    } catch (error) {
      console.warn('⚠️ Could not load design tokens schema');
    }
  }

  private loadTokensFromSchema(): void {
    try {
      // Check if schema has example tokens (for reference implementation)
      if (this.schema.examples && Array.isArray(this.schema.examples)) {
        for (const example of this.schema.examples) {
          if (example.tokens && Array.isArray(example.tokens)) {
            for (const token of example.tokens) {
              if (token.name && token.slug && token.value) {
                this.addToken(token.name, token.slug, token.value, token.category || 'other');
              }
            }
          }
        }
      }
    } catch (error) {
      // Silently continue if no tokens in schema
    }
  }

  /**
   * Parse hex color to RGB
   */
  private hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
    if (!match) return null;

    return {
      r: parseInt(match[1], 16),
      g: parseInt(match[2], 16),
      b: parseInt(match[3], 16),
    };
  }

  /**
   * Convert RGB to hex
   */
  private rgbToHex(r: number, g: number, b: number): string {
    return `#${[r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('')}`;
  }

  /**
   * Resolve a token value (handle references, hex to RGB conversion, etc.)
   */
  resolveToken(tokenName: string, maxDepth: number = 2): string {
    // Check for circular references
    if (this.resolutionStack.has(tokenName)) {
      throw new Error(`Circular reference detected: ${Array.from(this.resolutionStack).join(' -> ')} -> ${tokenName}`);
    }

    // Check depth limit
    if (this.resolutionStack.size >= maxDepth) {
      throw new Error(`Resolution depth exceeded for token: ${tokenName}`);
    }

    const token = this.tokens.get(tokenName);
    if (!token) {
      throw new Error(`Token not found: ${tokenName}`);
    }

    // If already resolved, return cached
    if (this.resolved.has(tokenName)) {
      return this.resolved.get(tokenName)!.resolvedValue;
    }

    this.resolutionStack.add(tokenName);

    try {
      let resolvedValue = token.value;

      // Handle hex color to RGB conversion
      if (resolvedValue.startsWith('#')) {
        const rgb = this.hexToRgb(resolvedValue);
        if (rgb) {
          resolvedValue = `rgb(${rgb.r} ${rgb.g} ${rgb.b})`;
        }
      }

      // Handle token references (e.g., "var(--color-primary-hover)")
      const tokenRefPattern = /var\(--[\w-]+\)/g;
      let match;
      while ((match = tokenRefPattern.exec(resolvedValue)) !== null) {
        const refName = match[0].slice(6, -1); // Extract token name from var(--name)
        try {
          const refValue = this.resolveToken(refName, maxDepth);
          resolvedValue = resolvedValue.replace(match[0], refValue);
        } catch (error) {
          throw new Error(`Failed to resolve reference ${refName} in ${tokenName}: ${error}`);
        }
      }

      this.resolutionStack.delete(tokenName);
      return resolvedValue;
    } catch (error) {
      this.resolutionStack.delete(tokenName);
      throw error;
    }
  }

  /**
   * Compute variants for a token (hover, active, focus, disabled)
   */
  computeVariants(token: ResolvedToken): Record<string, string> {
    const variants: Record<string, string> = {};

    if (!token.resolvedValue.startsWith('rgb')) {
      return variants; // Only compute variants for color tokens
    }

    // Parse RGB values
    const match = token.resolvedValue.match(/rgb\((\d+)\s+(\d+)\s+(\d+)\)/);
    if (!match) {
      return variants;
    }

    const [, rStr, gStr, bStr] = match;
    const r = parseInt(rStr, 10);
    const g = parseInt(gStr, 10);
    const b = parseInt(bStr, 10);

    // Compute variants (simplified approach)
    // Hover: lighten by 10%
    variants.hover = `rgb(${Math.min(255, Math.round(r * 1.1))} ${Math.min(255, Math.round(g * 1.1))} ${Math.min(255, Math.round(b * 1.1))})`;

    // Active: darken by 10%
    variants.active = `rgb(${Math.max(0, Math.round(r * 0.9))} ${Math.max(0, Math.round(g * 0.9))} ${Math.max(0, Math.round(b * 0.9))})`;

    // Focus: add brightness
    variants.focus = `rgb(${Math.min(255, Math.round(r * 1.15))} ${Math.min(255, Math.round(g * 1.15))} ${Math.min(255, Math.round(b * 1.15))})`;

    // Disabled: desaturate
    const brightness = (r + g + b) / 3;
    variants.disabled = `rgb(${Math.round(brightness * 0.6)} ${Math.round(brightness * 0.6)} ${Math.round(brightness * 0.6)})`;

    return variants;
  }

  /**
   * Check WCAG contrast compliance (placeholder)
   */
  checkWCAGCompliance(token: ResolvedToken): { aa: boolean; aaa: boolean } {
    // Placeholder implementation
    // In reality, this would calculate contrast ratios against white/black backgrounds
    return {
      aa: token.wcagCompliance?.aa ?? true,
      aaa: token.wcagCompliance?.aaa ?? false,
    };
  }

  /**
   * Resolve all tokens and generate report
   */
  generateResolutionReport(): ResolutionReport {
    const report: ResolutionReport = {
      timestamp: new Date().toISOString(),
      summary: {
        totalTokens: this.tokens.size,
        resolved: 0,
        errors: 0,
        circularReferences: 0,
      },
      tokens: [],
      errors: [],
      circularRefs: [],
    };

    for (const [tokenName, token] of this.tokens) {
      try {
        const resolvedValue = this.resolveToken(tokenName);

        const resolved: ResolvedToken = {
          name: token.name,
          slug: token.slug,
          value: token.value,
          resolvedValue,
          category: token.category,
          variants: this.computeVariants({ ...token, resolvedValue } as ResolvedToken),
          wcagCompliance: this.checkWCAGCompliance({ ...token, resolvedValue } as ResolvedToken),
        };

        this.resolved.set(tokenName, resolved);
        report.tokens.push(resolved);
        report.summary.resolved++;
      } catch (error: any) {
        report.summary.errors++;
        report.errors.push({
          token: tokenName,
          error: error.message,
        });

        // Check if it's a circular reference
        if (error.message.includes('Circular reference')) {
          report.summary.circularReferences++;
          const chain = error.message.match(/Circular reference detected: (.+)/)?.[1] || '';
          report.circularRefs.push({
            chain: chain.split(' -> '),
          });
        }
      }
    }

    return report;
  }

  /**
   * Save report to file
   */
  saveReport(report: ResolutionReport, outputDir: string = 'reports/token-resolution'): string {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `report-${timestamp}.json`;
    const filepath = path.join(outputDir, filename);

    fs.writeFileSync(filepath, JSON.stringify(report, null, 2));
    return filepath;
  }

  /**
   * Format report as markdown
   */
  formatMarkdown(report: ResolutionReport): string {
    const lines: string[] = [
      '# 🎨 Token Resolution Report',
      '',
      `Generated: ${new Date(report.timestamp).toLocaleString()}`,
      '',
      '## Summary',
      '',
      `| Metric | Value |`,
      `|--------|-------|`,
      `| Total Tokens | ${report.summary.totalTokens} |`,
      `| Successfully Resolved | ${report.summary.resolved} |`,
      `| Resolution Errors | ${report.summary.errors} |`,
      `| Circular References | ${report.summary.circularReferences} |`,
      `| Success Rate | ${Math.round((report.summary.resolved / report.summary.totalTokens) * 100)}% |`,
      '',
    ];

    if (report.tokens.length > 0) {
      lines.push('## Resolved Tokens (by category)');
      lines.push('');

      const byCategory: Record<string, ResolvedToken[]> = {};
      for (const token of report.tokens) {
        if (!byCategory[token.category]) {
          byCategory[token.category] = [];
        }
        byCategory[token.category].push(token);
      }

      for (const [category, tokens] of Object.entries(byCategory)) {
        lines.push(`### ${category.charAt(0).toUpperCase() + category.slice(1)}`);
        lines.push('');

        for (const token of tokens.slice(0, 5)) {
          lines.push(`**${token.name}**`);
          lines.push(`- Slug: \`${token.slug}\``);
          lines.push(`- Original: \`${token.value}\``);
          lines.push(`- Resolved: \`${token.resolvedValue}\``);

          if (token.variants && Object.keys(token.variants).length > 0) {
            lines.push('- Variants:');
            for (const [variantName, variantValue] of Object.entries(token.variants)) {
              lines.push(`  - ${variantName}: \`${variantValue}\``);
            }
          }

          lines.push('');
        }

        if (tokens.length > 5) {
          lines.push(`... and ${tokens.length - 5} more tokens`);
          lines.push('');
        }
      }
    }

    if (report.errors.length > 0) {
      lines.push('## ⚠️ Resolution Errors');
      lines.push('');

      for (const error of report.errors.slice(0, 10)) {
        lines.push(`### ${error.token}`);
        lines.push(`\`\`\`text\n${error.error}\n\`\`\``);
        lines.push('');
      }

      if (report.errors.length > 10) {
        lines.push(`... and ${report.errors.length - 10} more errors`);
        lines.push('');
      }
    }

    if (report.circularRefs.length > 0) {
      lines.push('## 🔄 Circular References');
      lines.push('');

      for (const ref of report.circularRefs) {
        lines.push(`\`${ref.chain.join(' → ')}\``);
      }

      lines.push('');
    }

    lines.push('---');
    lines.push('Generated by Token Resolution Engine');

    return lines.join('\n') + '\n';
  }

  /**
   * Add token for resolution
   */
  addToken(name: string, slug: string, value: string, category: string): void {
    this.tokens.set(name, {
      name,
      slug,
      value,
      category,
    });
  }
}

async function main() {
  try {
    console.log('\n🔍 Resolving Design Tokens...\n');

    const resolver = new TokenResolver();

    // Add sample tokens (in real implementation, these would be loaded from schema)
    resolver.addToken('Primary Color', 'color-primary', '#FF1493', 'colors');
    resolver.addToken('Primary Hover', 'color-primary-hover', 'var(--color-primary)', 'colors');
    resolver.addToken('Secondary Color', 'color-secondary', '#00CED1', 'colors');
    resolver.addToken('Base Spacing', 'spacing-base', '16px', 'spacing');
    resolver.addToken('Double Spacing', 'spacing-double', 'calc(var(--spacing-base) * 2)', 'spacing');

    // Generate report
    const report = resolver.generateResolutionReport();

    // Save JSON report
    const jsonPath = resolver.saveReport(report);
    console.log(`✅ JSON report saved to: ${jsonPath}`);

    // Save markdown report
    const markdownPath = jsonPath.replace('.json', '.md');
    fs.writeFileSync(markdownPath, resolver.formatMarkdown(report));
    console.log(`✅ Markdown report saved to: ${markdownPath}`);

    // Print summary
    console.log('\n' + resolver.formatMarkdown(report));

    console.log(`\n✅ Token resolution completed successfully\n`);

    // Exit with appropriate code
    if (report.summary.errors > 0) {
      process.exit(1);
    }
  } catch (error: any) {
    console.error(`\n❌ Token resolution failed: ${error.message}\n`);
    process.exit(1);
  }
}

main();
