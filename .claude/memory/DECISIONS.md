# Locked Decisions for ThisOneTimeOnAcidCom

## Decision: Repository Governance & Layout (Locked Dec 3, 2026)

**Decision:** Canonicalize governance files in `lightspeedwp/.github` (source of truth)
**Rationale:** Single source of truth for labels, templates, workflows across all LightSpeed projects; reduces duplication and drift
**Alternatives considered:**
- Keep local copies (rejected: causes drift when org changes rules)
- Use GitHub's native settings UI (rejected: not versioned; hard to audit)
**Approval:** Ash Shaw + Claude (locked)
**Status:** ✅ Complete (v1.0.0, deployed Dec 3, 2026)
**Impact:** Enables consistent labeling, templating, and workflows across projects
**Files affected:** `.github/labels.yml`, `.github/issue-types.yml`, `.github/ISSUE_TEMPLATE/*`, `.github/PULL_REQUEST_TEMPLATE/*`

---

## Decision: Spec 004 Navigation Design & Implementation (Locked Nov 1, 2026)

**Decision:** Implement 3-tier responsive navigation:
- Desktop (≥1024px): Inline 24px gap
- Tablet (768-1023px): Inline wrap, 8px/16px gap
- Mobile (<768px): Toggle + fixed drawer (80vw max 320px)

**Rationale:** Balances accessibility, responsive design, and visual hierarchy; meets WCAG 2.2 AA/AAA compliance
**Alternatives considered:**
- Hamburger-only mobile (rejected: not accessible; no keyboard support)
- Always-open drawer (rejected: wastes space on mobile; UX poor)
**Design system:** v2.0.0 with 116 CSS variables, 9-color palette
**Approval:** Ash Shaw + Claude (locked)
**Status:** ✅ Complete (PR #699, v1.0.0 release, Dec 3, 2026)
**Files:** `.github/specs/004-book-website-navigation/`
**Impact:** Foundation for Specs 008, 010, 011 (design tokens & validation)

---

## Decision: Spec 002 Media Library Provider (Locked Jan 25, 2027)

**Decision:** Primary: Git LFS + CDN ($1-2K/year for 100GB)
**Rationale:** Cost leader (5-8x cheaper than alternatives); version control audit trail (critical for Spec 005); portable (no vendor lock-in); team familiar
**Alternatives considered:**
- Netlify Blobs (rejected: 5-8x more expensive; acceptable fallback only)
- Cloudinary (rejected: overkill for TOA; $2.5-3.5K/year expensive)
**Fallback:** Netlify Blobs (48-hour pivot if Git LFS friction unmanageable)
**Approval:** Ash Shaw + Claude (locked)
**Status:** 🔒 Locked (not yet implemented; decision ready for Jan 13-27 evaluation)
**Timeline:** 15-day evaluation Jan 13-27; decision locks Jan 25; Spec 002 update Jan 27
**Budget:** $1-2K/year (primary), $5-8K (fallback)
**Impact:** Unblocks Spec 005 reader access (needs media library); enables original TOA assets

---

## Decision: Spec 008 CSS Migration Phase 1-3 (Locked Dec 10, 2026)

**Decision:** 3-phase hex/RGB remediation:
- Phase 1 (220 safe hex → token): Exact palette matches, low-risk (Dec 11-14)
- Phase 2 (100 RGB opacity variants): Approved by exception process (Feb 2027)
- Phase 3 (50 decorative colors): Explicit approval required (Feb 2027)

**Rationale:** Incremental risk reduction; Phase 1 uses validator to auto-approve safe replacements; phases 2-3 require explicit sign-off
**Decision driver:** Spec 011 validator framework (now available as of Dec 11)
**Approval:** Ash Shaw + Claude (locked)
**Status:** 📋 Ready to start (Spec 011 unblocks this)
**Files affected:** 105 CSS files; `src/styles/_design-tokens.scss` token definitions
**Impact:** 100% token coverage across all CSS; enforces design system compliance

---

## Decision: Spec 011 Design Token Validation Framework (Locked Dec 10, 2026)

**Decision:** 4-layer validation architecture:
- Layer 1: Pre-commit hooks (<1s, staged files only, non-blocking)
- Layer 2: CI/CD validation (3-5s, all files, blocks merge on critical violations)
- Layer 3: Audit scripts (token inventory, usage patterns, drift detection)
- Layer 4: Build-time validation (enum checking, type safety)

**Rationale:** Balance real-time feedback (pre-commit) with strict enforcement (CI/CD); separate concerns (audit vs. block)
**Token governance:** 3-phase exception handling (Phase 1 strict, Phase 2 opacity variants, Phase 3 explicit approval)
**Alternatives considered:**
- CI/CD-only (rejected: feedback too late; commit already pushed)
- Pre-commit-only (rejected: no enforcement on main)
**Approval:** Ash Shaw + Claude (locked)
**Status:** ✅ Complete (PR #802 merged Dec 11, 2026)
**Files:** `.github/specs/011-design-token-validation/`, `scripts/resolve-tokens.ts`, `.husky/pre-commit`
**Impact:** Unblocks Specs 008 (Phase 1-3), 010 (token validation), and future design system work

---

## Decision: Solo Development Model (Locked Nov 1, 2026)

**Decision:** This project is maintained by a single developer (Ash Shaw) without team coordination
**Implications:**
- No team handoffs or dependencies
- Self-review sufficient (approval count = 1)
- Flexible scheduling; can pause/resume at any time
- Prioritize high-impact work over completeness
- Memory files replace team context handoff

**Approval:** Ash Shaw (locked)
**Status:** 🔒 Active (affects all work planning and scheduling)

---

## Decision: Base Branch is main (Locked Nov 1, 2026)

**Decision:** All feature work derives from `main` (no develop branch)
**Rationale:** Figma Make and Netlify default to `main`, making it the canonical source for all feature and integration work
**Alternatives considered:**
- main + develop (rejected: extra complexity; unnecessary for solo dev)
**Approval:** Ash Shaw + Claude (locked)
**Status:** 🔒 Active (affects all branch creation)

---

## Decision: Design System v2.0.0 Token Strategy (Locked Oct 15, 2026)

**Decision:** 116 semantic CSS tokens in 8 categories:
- Colors: 9-color palette (deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple)
- Spacing, typography, shadows, borders, z-index, gradients, animations

**Naming:** `--{category}-{name}` (e.g., `--color-neon-pink`, `--spacing-md`, `--font-size-lg`)
**Migration path:** WordPress/Gutenberg alias layer for backward compatibility
**Rationale:** Semantic naming improves clarity; aligns with modern design systems; CSS variables provide runtime flexibility
**Approval:** Ash Shaw + Claude (locked)
**Status:** ✅ Complete (deployed v2.0.0 in Spec 004)
**Impact:** Foundation for Specs 008, 010, 011

---

*Last updated: 2026-12-11*
*All decisions locked and approved unless otherwise noted*
