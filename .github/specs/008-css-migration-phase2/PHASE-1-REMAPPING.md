# Phase 1: Hex-to-Token Remapping Reference

**Quick reference for safe color replacements across all 105 CSS files.**

## Color Mappings

### White/Cream Colors

| Hardcoded | Token | Usage |

|-----------|-------|-------|
| `#fff` | `var(--color-warm-cream)` | Pure white backgrounds |

| `#FFF` | `var(--color-warm-cream)` | Uppercase variant |
| `#FFFFFF` | `var(--color-warm-cream)` | Full hex form |

| `#f6f2eb` | `var(--color-warm-cream)` | Design system cream (RGB: 246 242 235) |
| `#F6F2EB` | `var(--color-warm-cream)` | Uppercase variant |

### Tan/Beige Colors

| Hardcoded | Token | Usage |

|-----------|-------|-------|
| `#cfc7bb` | `var(--color-warm-tan)` | Tan accent color |

| `#CFC7BB` | `var(--color-warm-tan)` | Uppercase variant |

---

## Find & Replace Commands

### Grep to Find All Instances

```bash
# Count total hex colors across all files
| grep -r "#fff\|#FFF\|#FFFFFF\|#f6f2eb\|#F6F2EB\|#cfc7bb\|#CFC7BB" src/styles/blocks/ | wc -l |

# List all files with hex colors
| grep -l "#fff\|#FFF\|#FFFFFF\|#f6f2eb\|#F6F2EB\|#cfc7bb\|#CFC7BB" src/styles/blocks/*.css |
```text
### VS Code Find & Replace

1. Open Find & Replace (`Ctrl+H` / `Cmd+H`)
2. For each file being migrated:

**Step 1: Pure white**
- Find: `#FFF` (or `#fff` or `#FFFFFF`)
- Replace: `var(--color-warm-cream)`
- Replace All in file

**Step 2: Design system cream**
- Find: `#F6F2EB` (or `#f6f2eb`)
- Replace: `var(--color-warm-cream)`
- Replace All in file

**Step 3: Tan**
- Find: `#CFC7BB` (or `#cfc7bb`)
- Replace: `var(--color-warm-tan)`
- Replace All in file

---

## Migration Workflow Per File

```text
1. Open CSS file in editor
2. Run grep to count instances in file:
| grep -o "#fff\|#FFF\|#FFFFFF\|#f6f2eb\|#F6F2EB\|#cfc7bb\|#CFC7BB" file.css | wc -l |
3. Use Find & Replace (3 passes for 3 color groups)
4. Verify no hardcoded colors remain:
| grep "#fff\|#FFF\|#FFFFFF\|#f6f2eb\|#F6F2EB\|#cfc7bb\|#CFC7BB" file.css |
5. Run npm test:unit (should pass all 1,690)
6. Run npm run lint:css (should be clean)
7. Commit: git commit -m "refactor(colors): Replace colors → tokens in {file}"
```text
---

## Files by Priority (Instance Count)

**High-Impact (100+ instances):**
- [ ] book-dark-mode.css — 171 instances
- [ ] ebook-enhanced-contrast.css — 72 instances
- [ ] search.css — 55 instances
- [ ] stickers-page.css — 43 instances
- [ ] mobile-menu.css — 34 instances

**Medium-Impact (10–50 instances):**
- [ ] 10 files with 10–50 instances each
- [ ] 10 files with 10–50 instances each

**Low-Impact (<10 instances):**
- [ ] 60+ remaining files

---

## Token Definitions

All tokens are defined in `src/styles/_design-tokens.scss`:

```scss
/_ Warm palette colors _/
--color-warm-cream: rgb(246 242 235);    /_ #f6f2eb _/
--color-warm-tan: rgb(207 199 187);      /_ #cfc7bb _/
```text
These replace all variations of:
- Pure white (#fff, #FFF, #FFFFFF)
- Design cream (#f6f2eb, #F6F2EB)
- Warm tan (#cfc7bb, #CFC7BB)

---

## Validation Checklist

After migrating each file:

- [ ] All hardcoded colors replaced
- [ ] No `#fff`, `#FFF`, `#FFFFFF`, `#f6f2eb`, `#F6F2EB`, `#cfc7bb`, `#CFC7BB` remain
- [ ] npm test:unit passes (1,690 tests)
- [ ] npm run lint:css passes (zero errors)
- [ ] npm run build passes
- [ ] Commit pushed to feat/spec-008-hard-coded-audit branch

---

**Last Updated:** 2026-12-10
**Phase:** 1 (Safe Hex Replacements)
**Total Instances to Replace:** ~227
