# Figma Make Prompt 1: Navigation Exposure — Execution Guide

**Status**: Decision 7 applied; execution still requires the gates in [spec.md](../spec.md)  
**Scope**: Update navigation component to hide Speaking, Events, and Media routes from public sitemap  
**Approval Gate**: Gates 1, 2 ✅ COMPLETE  
**Decision Dependency**: Blocking Decision 7 (Route Enforcement Verification) → **Selected Option A** ✅

---

## Executive Summary

Update the ThisOneTimeOnAcidCom Figma navigation component to:
- Remove /speaking, /events, /media from the visible navigation menu
- Keep these routes accessible internally (accessible at URLs, but not discoverable via search)
- Apply route enforcement using **Option A** (noindex meta tags + sitemap.xml exclusion; no robots.txt `Disallow`)
- Preserve responsive navigation states across desktop, tablet, and mobile

**Outcome**: Navigation component shows only 4 visible items (Home, About, Book, Contact) while hidden routes remain accessible with noindex enforcement.

---

## The Work

### 1. Update Navigation Component in Figma

**Current state** (before):
- Navigation menu displays: Home, About, Book, Speaking, Events, Media, Contact
- Robots.txt: No exclusions
- Sitemap.xml: Includes all routes
- Meta tags: `<meta name="robots" content="index, follow">` (default)

**Target state** (after):
- Navigation menu displays: Home, About, Book, Contact
- Speaking, Events, Media removed from visible menu
- Responsive states preserved:
  - Desktop (≥1024px): Horizontal menu
  - Tablet (768-1023px): Horizontal menu with wrapping
  - Mobile (<768px): Hamburger menu with drawer

### 2. Implement Route Enforcement (Decision 7 Option A)

Apply **both enforcement methods** for /speaking, /events, /media, and keep robots.txt free of `Disallow` rules for them:

#### A. Meta Tags (on each hidden route page)
Add to page header:
```html
<meta name="robots" content="noindex, nofollow">
```
This tells search engines: "Don't index this page and don't follow links from it."

#### B. Robots.txt (no change for these routes)
Do **not** add `Disallow` rules for /speaking, /events or /media. A `Disallow` rule stops crawlers fetching the page, so they would never see the noindex directive.

#### C. Sitemap.xml Exclusion
Remove these entries from sitemap.xml:
- `<loc>https://thisonetimeonacid.com/speaking</loc>`
- `<loc>https://thisonetimeonacid.com/events</loc>`
- `<loc>https://thisonetimeonacid.com/media</loc>`

This tells search engines: "These routes are not part of our public site map."

---

## Acceptance Criteria

All of these must be true when complete:

✅ **CR-1.1**: Navigation component in Figma shows ONLY these 4 items:
- Home (/)
- About (/about)
- Book (/book)
- Contact (/contact)

✅ **CR-1.2**: Hidden routes (/speaking, /events, /media) are:
- NOT visible in navigation menu
- Still accessible at their URLs (not deleted)
- Marked with noindex meta tags

✅ **CR-1.3**: The approved enforcement method is applied:
- ✓ Meta tag: `<meta name="robots" content="noindex, nofollow">`
- ✓ Sitemap.xml: Excludes /speaking, /events, /media
- ✓ Robots.txt: No `Disallow` rule matches /speaking, /events or /media

✅ **CR-1.4**: Responsive design preserved for:
- Desktop navigation (horizontal menu)
- Tablet navigation (horizontal with wrapping)
- Mobile navigation (hamburger + drawer)

✅ **CR-1.5**: Only /speaking, /events, /media removed:
- No other navigation links changed
- No accidental deletions of other routes
- All other routes remain visible and functional

✅ **CR-1.6**: Before/after comparison available:
- Screenshot of navigation BEFORE (with all 7 items)
- Screenshot of navigation AFTER (with 4 items)
- Visual comparison shows the three removed items clearly

---

## Step-by-Step Execution

### Phase 1: Navigation Component Update (Figma)

1. Open ThisOneTimeOnAcidCom Figma file
2. Locate the navigation component (typically named "Navigation", "Header", or "Nav Bar")
3. Find the link items:
   - Home (/)
   - About (/about)
   - Book (/book)
   - Speaking (/speaking) ← **REMOVE THIS**
   - Events (/events) ← **REMOVE THIS**
   - Media (/media) ← **REMOVE THIS**
   - Contact (/contact)
4. Delete the three hidden route components
5. Verify responsive states still work (desktop, tablet, mobile)
6. Generate BEFORE screenshot (before removing routes)
7. Take AFTER screenshot (after removing routes)

### Phase 2: Route Enforcement Implementation

1. **Meta Tag Application**:
   - Add `<meta name="robots" content="noindex, nofollow">` to:
     - /speaking page header
     - /events page header
     - /media page header

2. **Robots.txt Check**:
   - Confirm robots.txt has no `Disallow` rule for /speaking, /events or /media (do not add any)

3. **Sitemap.xml Update**:
   - Remove three `<loc>` entries:
     - `https://thisonetimeonacid.com/speaking`
     - `https://thisonetimeonacid.com/events`
     - `https://thisonetimeonacid.com/media`

### Phase 3: Validation

1. ✅ Confirm navigation menu shows only 4 items (Home, About, Book, Contact)
2. ✅ Verify /speaking, /events, /media are still accessible at their URLs
3. ✅ Verify noindex meta tags present on hidden pages
4. ✅ Verify robots.txt has no Disallow rules for the three hidden routes
5. ✅ Verify Sitemap.xml excludes three hidden routes
6. ✅ Test responsive states (desktop/tablet/mobile navigation)
7. ✅ Generate before/after comparison

---

## Claude Code Execution Specification

### Input Format

Claude receives the current navigation component specification and applies Decision 7 (Option A) to generate updated navigation with route enforcement.

**Input Expectations**:
- Current navigation menu structure (7 items: Home, About, Book, Speaking, Events, Media, Contact)
- Responsive breakpoints (768px, 1024px)
- Current route configuration (all 7 routes currently visible)
- Design baseline applied (Space Grotesk, Inter; color palette from approved 9-color baseline)

**Example Input Prompt**:
```
# Update Navigation Component — Prompt 1

Based on Spec 004 decision 7 (Option A):
- Restrict visibility to 4 items (Home, About, Book, Contact)
- Remove: Speaking, Events, Media from visible menu
- Apply route enforcement:
  1. Meta tags: <meta name="robots" content="noindex, nofollow"> on /speaking, /events, /media
  2. Sitemap.xml: Exclude /speaking, /events, /media entries
  3. Robots.txt: No Disallow rules for these routes
- Preserve responsive states (desktop/tablet/mobile)
- Include before/after component specifications
```

### Output Format

Claude produces a Markdown specification with:

1. **Updated Navigation Structure** (Markdown/pseudo-code)
   ```
   Navigation Menu (4 items):
   - Home (/) [link, active state, hover state]
   - About (/about) [link, active state, hover state]
   - Book (/book) [link, active state, hover state]
   - Contact (/contact) [link, active state, hover state]
   
   Hidden Routes (not in menu, but accessible):
   - Speaking (/speaking) [internal access only, noindex applied]
   - Events (/events) [internal access only, noindex applied]
   - Media (/media) [internal access only, noindex applied]
   ```

2. **Route Enforcement Specification**
   ```markdown
   ### Meta Tag Implementation
   Add to each hidden route page header:
   <meta name="robots" content="noindex, nofollow">
   
   ### Robots.txt Specification
   No changes required. No Disallow rules for /speaking, /events, /media.
   
   ### Sitemap.xml Specification
   Remove these entries:
   - <loc>https://thisonetimeonacid.com/speaking</loc>
   - <loc>https://thisonetimeonacid.com/events</loc>
   - <loc>https://thisonetimeonacid.com/media</loc>
   ```

3. **Responsive States Specification**
   ```markdown
   ### Desktop Navigation (≥1024px)
   - Display: Horizontal menu
   - Layout: Flexbox flex-direction: row, justify-content: space-between
   - Items: 4 items in one row
   - Spacing: gap: 2rem
   
   ### Tablet Navigation (768–1023px)
   - Display: Horizontal menu with wrapping
   - Items: May wrap to 2 rows if viewport narrows
   - Spacing: Adjusted for tablet viewport (gap: 1.5rem)
   
   ### Mobile Navigation (<768px)
   - Display: Hamburger button + drawer menu
   - Drawer: Overlay menu with 4 items stacked vertically
   - Animation: Slide-in from left (0.3s ease)
   ```

4. **Before/After Comparison**
   ```markdown
   ### Before (Current State)
   Navigation shows 7 items:
   Home | About | Book | Speaking | Events | Media | Contact
   
   ### After (Updated State)
   Navigation shows 4 items:
   Home | About | Book | Contact
   
   Changes:
   - ✅ Removed: Speaking (/speaking)
   - ✅ Removed: Events (/events)
   - ✅ Removed: Media (/media)
   - ✅ Applied meta noindex tags to hidden routes
   - ✅ Sitemap.xml updated to exclude 3 hidden routes
   - ✅ Responsive states preserved
   ```

5. **Component Definition** (Markdown format)
   ```markdown
   ### Navigation Component Specification
   
   **Component Name**: Navigation
   
   **Props**:
   - items: MenuItem[] (4 items for public menu)
   - currentRoute: string
   - onNavigate: (route: string) => void
   - isOpen: boolean (mobile drawer state)
   
   **States**:
   - default: Normal appearance
   - hover: Item background changes on hover
   - active: Current route highlighted with pink accent
   - focus: Keyboard focus indicator (2px outline)
   
   **Responsive Behavior**:
   - Desktop: Horizontal flex layout (≥1024px)
   - Tablet: Horizontal with wrap (768–1023px)
   - Mobile: Hamburger + drawer (<768px)
   ```

### Validation Criteria

Claude output is VALID when:
- ✅ All 6 acceptance criteria (CR-1.1–CR-1.6) can be verified from output
- ✅ Meta tag specification includes all 3 hidden routes (/speaking, /events, /media)
- ✅ Sitemap.xml shows 3 entries removed
- ✅ Robots.txt confirmed free of Disallow rules for hidden routes
- ✅ Responsive states documented for all 3 breakpoints
- ✅ Before/after comparison clearly shows the 3 removed items
- ✅ Component definition includes all required props, states, and responsive behavior

### Error Handling

**If navigation component name is unknown**:
- Use generic "Navigation" or "Header.Navigation" as the component name
- Document assumption: "Component location to be confirmed in implementation phase"

**If responsive breakpoints differ from spec**:
- Use the specified breakpoints (768px, 1024px)
- Document any conflicts with existing design system

**If sitemap.xml format unknown**:
- Provide generic XML format example
- Document: "Exact sitemap.xml implementation by development team"

---

## Error Handling

**Issue: Hidden routes still appear in navigation menu**
- Verify component structure in Figma (routes may be in child components)
- Check if component instance is overriding the main component
- Regenerate with explicit route identifiers: "/speaking", "/events", "/media"

**Issue: Enforcement strategy conflicts with other configs**
- Document the conflict with ⚠️ notation
- Mark for resolution in implementation phase
- Do not ignore—flag for team review

**Issue: Responsive states broken after changes**
- Check that link removal didn't affect layout calculations
- Re-test menu collapse/expand on mobile
- Verify breakpoint triggers (768px, 1024px) still work

---

## Reference Documents

| Document | Version | Purpose |
| ---------- | --------- | --------- |
| 03-author-decisions-launch-scope.md | v1.3.0 | Source for Speaking/Events/Media exclusion |
| 04-design-brief.md | v1.1.2 | Design baseline & responsive breakpoints |
| 06-website-reading-prd.md | v1.1.1 | Implementation guidance |
| Blocking Decision 7 | Resolved → Option A | Route enforcement method (noindex meta + sitemap.xml exclusion; no robots.txt Disallow) |

---

## Deliverables

When Prompt 1 execution is complete, provide:

1. **Updated Figma Component**
   - Navigation shows 4 items only (Home, About, Book, Contact)
   - Responsive states intact

2. **Route Enforcement Rules**
   - Meta tags documented for each hidden route
   - Robots.txt confirmed free of Disallow rules for hidden routes
   - Sitemap.xml entries identified for removal

3. **Before/After Comparison**
   - Screenshot showing original navigation (7 items)
   - Screenshot showing updated navigation (4 items)
   - Visual diff highlighting removed routes

4. **Validation Report**
   - Checklist confirming all 6 acceptance criteria met
   - Any conflicts or issues documented with ⚠️ notation

---

## Success Definition

✅ **Prompt 1 is complete when**:
- Navigation component updated in Figma (4 visible items)
- Approved enforcement applied (noindex meta tags + sitemap.xml exclusion; no robots.txt Disallow)
- Before/after comparison generated
- All acceptance criteria (CR-1.1 through CR-1.6) verified
- No unintended side effects (other navigation items intact)
- Team can review and approve the changes

---

## Next Steps (After Prompt 1)

Once Prompt 1 is complete:
- **Prompt 2A** can execute independently (Design System Baseline Export)
- **Prompt 2B** can execute independently (Navigation Design Specification)
- **Prompt 3A** can execute independently (Reader Access Copy & Forms)

Prompts 3B and 3C are also unblocked and ready when needed.
