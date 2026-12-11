# Design System Documentation

This folder contains the canonical design system documentation for ThisOneTimeOnAcidCom.

## Files

- **[DESIGN-SYSTEM-GUIDELINES.md](./DESIGN-SYSTEM-GUIDELINES.md)** — Master reference for design system v2.0
  - 180+ semantic CSS tokens (colors, spacing, typography, shadows, borders, z-index, gradients)
  - Unified naming convention across SCSS, CSS, JS/TS, JSON, Markdown
  - Usage patterns for all file types
  - Enforcement rules & validation

- **[DESIGN-TOKEN-INVENTORY.md](./DESIGN-TOKEN-INVENTORY.md)** — Complete token catalog
  - All 180+ tokens with RGB values
  - Quick reference by category
  - WCAG compliance notes
  - Implementation status per token

## Related Specifications

- **[Spec 004: Book Website Navigation](../../specs/004-book-website-navigation/)** — Established design system v2.0
- **[Spec 008: CSS Migration & Page Design Alignment](../../specs/008-css-migration-phase2/)** — Phase 2 migration across all pages
- **[Spec 010: CSS Token Modernization](../../specs/010-css-token-modernization/)** — Remove WordPress prefixes, modern naming

## Key Principle

**Always use design tokens or CSS variable names in all files** (SCSS, CSS, JS/TS, JSON, Markdown).  
Never hardcode colors, spacing, or typography values.

## Maintenance

Design system documentation is updated when:
- A new token is added (category expansion)
- Naming conventions change (across specs)
- WCAG compliance status shifts
- Implementation patterns evolve

See [CLAUDE.md](/CLAUDE.md) for specification maintenance process.

---

*Last updated: 2026-12-11*
