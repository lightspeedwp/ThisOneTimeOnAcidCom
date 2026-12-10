# Claude Prompt 1: Navigation Structure & Full-Screen Menu — Execution Guide

**Status**: Decision 7 applied; full-screen menu strategy approved
**Scope**: Update navigation component from 4-item popover to full-screen drawer menu with 8 items; add Journal, Newsletter, Waitlist, Podcast; hide Speaking, Events, Media
**Approval Gate**: Gates 1, 2 ✅ COMPLETE
**Decision Dependency**: Blocking Decision 7 (Route Enforcement Verification) → **Selected Option A** ✅

---

## Executive Summary

Update the ThisOneTimeOnAcidCom navigation component to:
- **Change from popover to full-screen drawer menu** (better content discovery, scales to 8+ items)
- Display 8 visible items: Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact
- Hide /speaking, /events, /media from visible menu + search (noindex meta tags + sitemap.xml exclusion)
- Link "Book" page → "/read-the-draft" (internal navigation, not in menu)
- Support separate email lists: Waitlist (exclusive early access) & Newsletter (general updates)
- Preserve responsive navigation states across desktop, tablet, and mobile

**Outcome**: Navigation drawer shows 8 discoverable items covering core content and email signups while keeping future initiatives (Speaking, Events, Media) accessible but hidden from search.

---

## The Work

### 1. Update Navigation Component in Figma

**Current state** (before):
- Navigation menu displays: Home, About, Book, Speaking, Events, Media, Contact (7 items in popover/horizontal)
- Menu type: Popover dropdown or horizontal bar
- Robots.txt: No exclusions
- Sitemap.xml: Includes all routes
- Meta tags: `<meta name="robots" content="index, follow">` (default)
- Email signup: Single endpoint or none

**Target state** (after):
- Navigation menu displays: Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact (8 items in full-screen drawer)
- Menu type: Full-screen overlay drawer (hamburger button on mobile, persistent or toggle on desktop)
- Speaking, Events, Media removed from visible menu (hidden with noindex)
- Read the Draft (/read-the-draft) linked from Book page (not in main menu)
- Responsive states preserved:
  - Desktop (≥1024px): Full-screen drawer (hamburger trigger or persistent sidebar)
  - Tablet (768-1023px): Full-screen drawer with adjusted spacing
  - Mobile (<768px): Full-screen drawer, overlay with tap-to-close

### 2. Email List Strategy

Two separate email signup destinations:

**A. Waitlist (/waitlist)**
- Purpose: Exclusive early access to book website & announcements
- Audience: People waiting for book access
- Emails sent: Book updates, early access invites, exclusive content
- In menu: Yes (primary CTA for book readers)

**B. Newsletter (/newsletter)**
- Purpose: General updates about writing, early content access, book announcements
- Audience: Content-focused readers interested in Journal updates & book progress
- Emails sent: New blog posts, book announcements, early content, updates
- In menu: Yes (secondary CTA for writers/regular readers)
- **Important**: Users should be able to sign up for both lists or choose one

**C. Cross-promotion**
- Waitlist page can offer option to also subscribe to Newsletter
- Newsletter page can offer option to also join Waitlist
- Treat as separate lists in email platform (allow users to be on both)

---

### 3. Implement Route Enforcement (Decision 7 Option A)

Apply **both enforcement methods** for /speaking, /events, /media, and keep robots.txt free of `Disallow` rules for them:

#### A. Meta Tags (on each hidden route page)
Add to page header:
```html
<meta name="robots" content="noindex, nofollow">
```text
This tells search engines: "Don't index this page and don't follow links from it."

#### B. Robots.txt (no change for these routes)
Do **not** add `Disallow` rules for /speaking, /events or /media. A `Disallow` rule stops crawlers fetching the page, so they would never see the noindex directive.

#### C. Sitemap.xml Exclusion
Remove these entries from sitemap.xml:
- `<loc>https://thisonetimeonacid.com/speaking</loc>`
- `<loc>https://thisonetimeonacid.com/events</loc>`
- `<loc>https://thisonetimeonacid.com/media</loc>`

This tells search engines: "These routes are not part of our public site map."

#### D. Book → Read the Draft Internal Link
- Book page should link to `/read-the-draft` (internal page navigation)
- `/read-the-draft` does NOT appear in main navigation menu
- Include in sitemap.xml (it's public, just not promoted in nav)

---

## Acceptance Criteria

All of these must be true when complete:

✅ **CR-1.1**: Navigation component shows exactly 8 visible items in this order:
- Home (/)
- About (/about)
- Book (/book)
- Journal (/journal)
- Podcast (/podcast)
- Newsletter (/newsletter)
- Waitlist (/waitlist)
- Contact (/contact)

✅ **CR-1.2**: Menu structure is full-screen drawer:
- Mobile (<768px): Hamburger button opens full-screen overlay
- Tablet (768–1023px): Full-screen drawer with adjusted spacing
- Desktop (≥1024px): Full-screen drawer (hamburger or persistent sidebar option)

✅ **CR-1.3**: Book page internal linking:
- Book page contains link to `/read-the-draft`
- `/read-the-draft` is NOT in main navigation menu
- Read the Draft page is included in sitemap.xml (discoverable via search)

✅ **CR-1.4**: Email signup lists (Waitlist vs. Newsletter):
- Both `/waitlist` and `/newsletter` are separate pages
- Both have signup forms visible
- Users can sign up for one, both, or neither (user choice)
- Form CTAs clearly distinguish: "Early Access" (Waitlist) vs. "Updates" (Newsletter)

✅ **CR-1.5**: Hidden routes (/speaking, /events, /media) are:
- NOT visible in navigation menu
- Still accessible at their URLs (not deleted)
- Marked with noindex meta tags
- Excluded from sitemap.xml

✅ **CR-1.6**: The approved enforcement method is applied:
- ✓ Meta tags: `<meta name="robots" content="noindex, nofollow">` on /speaking, /events, /media
- ✓ Sitemap.xml: Excludes /speaking, /events, /media; includes /read-the-draft
- ✓ Robots.txt: No `Disallow` rules for /speaking, /events or /media

✅ **CR-1.7**: Responsive design preserved:
- Full-screen drawer works on mobile, tablet, desktop
- Touch targets meet WCAG AA (minimum 44px × 44px)
- Menu items remain readable on all screen sizes
- Hamburger button/close button clearly visible

✅ **CR-1.8**: No unintended side effects:
- All 8 visible navigation items functional
- No other routes accidentally removed
- All existing pages (Home, About, Book, Contact) remain unchanged except for new Book → Read the Draft link
- Speaking, Events, Media still accessible but hidden (noindex applied)

✅ **CR-1.9**: Before/after comparison available:
- Screenshot of navigation BEFORE (4-item popover or old structure)
- Screenshot of navigation AFTER (8-item full-screen drawer)
- Visual comparison clearly shows added items: Journal, Podcast, Newsletter, Waitlist

---

## Step-by-Step Execution

### Phase 1: Navigation Component Architecture (Figma)

1. Open ThisOneTimeOnAcidCom Figma file
2. Locate the navigation component (typically named "Navigation", "Header", "Nav Bar", or "Menu")
3. **Change menu type from popover to full-screen drawer:**
   - If currently horizontal bar or popover: convert to full-screen overlay
   - Add hamburger button (mobile trigger) or persistent drawer
   - Drawer should overlay content (mobile) or slide in from side/top

4. **Update navigation items to 8 total:**
   - Home (/)
   - About (/about)
   - Book (/book) ← will link to /read-the-draft internally (not in menu)
   - Journal (/journal) ← **ADD THIS**
   - Podcast (/podcast) ← **ADD THIS**
   - Newsletter (/newsletter) ← **ADD THIS**
   - Waitlist (/waitlist) ← **ADD THIS**
   - Contact (/contact)

5. **Remove from visible menu (but keep accessible):**
   - Speaking (/speaking) ← NOT in menu, noindex applied
   - Events (/events) ← NOT in menu, noindex applied
   - Media (/media) ← NOT in menu, noindex applied

6. **Add internal link:**
   - Book page should link to /read-the-draft (this link is on the Book page, not in main menu)

7. **Test responsive states:**
   - Desktop (≥1024px): Full-screen drawer (hamburger trigger or persistent)
   - Tablet (768–1023px): Full-screen drawer with adjusted spacing
   - Mobile (<768px): Full-screen overlay, hamburger button, tap-to-close

8. **Generate comparison screenshots:**
   - BEFORE: Current 4-item or old structure
   - AFTER: New 8-item full-screen drawer

### Phase 2: Email List Configuration

1. **Verify two separate email signup destinations:**
   - `/waitlist` page exists with early-access signup form
   - `/newsletter` page exists with general updates signup form

2. **Email list separation:**
   - Waitlist: "Early Access to Book" CTA
   - Newsletter: "Get Writing Updates" CTA
   - Both pages should indicate users can sign up for one, both, or neither

3. **Cross-promotion (optional):**
   - Waitlist page can offer "Also subscribe to newsletter?" option
   - Newsletter page can offer "Join early access waitlist?" option

### Phase 3: Route Enforcement Implementation (Decision 7 - Option A)

1. **Meta Tag Application:**
   - Add `<meta name="robots" content="noindex, nofollow">` to page headers:
     - /speaking
     - /events
     - /media

2. **Robots.txt Verification:**
   - Confirm robots.txt does NOT contain `Disallow` rules for /speaking, /events, or /media
   - (Disallow would prevent crawlers from fetching these pages, so they'd never see the noindex tag)

3. **Sitemap.xml Update:**
   - Remove three entries:
     - `<loc>https://thisonetimeonacid.com/speaking</loc>`
     - `<loc>https://thisonetimeonacid.com/events</loc>`
     - `<loc>https://thisonetimeonacid.com/media</loc>`
   - **Keep this entry** (Read the Draft is public, just not in menu):
     - `<loc>https://thisonetimeonacid.com/read-the-draft</loc>`

### Phase 4: Validation Checklist

1. ✅ Navigation menu shows exactly 8 items (Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact)
2. ✅ Menu is full-screen drawer (not popover or horizontal bar)
3. ✅ Hamburger button opens/closes menu on mobile and tablet
4. ✅ Book page has internal link to /read-the-draft
5. ✅ /read-the-draft does NOT appear in main navigation menu
6. ✅ /waitlist page has email signup form (Waitlist list)
7. ✅ /newsletter page has email signup form (Newsletter list)
8. ✅ Users can sign up for Waitlist, Newsletter, both, or neither
9. ✅ /speaking, /events, /media are NOT visible in menu but still accessible at URLs
10. ✅ /speaking, /events, /media have noindex meta tags
11. ✅ robots.txt has no Disallow rules for hidden routes
12. ✅ Sitemap.xml excludes /speaking, /events, /media but includes /read-the-draft
13. ✅ Responsive states work (mobile, tablet, desktop)
14. ✅ Touch targets meet WCAG AA (minimum 44px × 44px)
15. ✅ Before/after screenshots show transition from old to new menu structure

---

## Claude Code Execution Specification

### Input Format

Claude receives the current navigation component specification and applies Decision 7 (Option A) + new page strategy to generate updated full-screen navigation.

**Input Expectations**:
- Current navigation menu structure (4-item popover or old horizontal bar)
- Responsive breakpoints (768px, 1024px)
- New pages to add: Journal, Podcast, Newsletter, Waitlist
- Route configuration: Hide Speaking, Events, Media; add visible Journal, Podcast, Newsletter, Waitlist
- Internal routing: Book → /read-the-draft (page link, not menu)
- Design baseline applied (Space Grotesk, Inter; color palette from approved 9-color baseline)

**Example Input Prompt**:
```markdown
# Update Navigation Component — Prompt 1

Based on Spec 004 decision 7 (Option A) + approved menu strategy:

## Menu Changes
- Change from 4-item popover to full-screen drawer menu
- Display 8 items: Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact
- Remove: Speaking, Events, Media from visible menu (keep hidden with noindex)

## Internal Routing
- Book page links to /read-the-draft (content page, not in main menu)

## Email Lists
- Two separate signup destinations:
  - /waitlist: "Early Access to Book" (exclusive)
  - /newsletter: "Get Writing Updates" (general)
  - Users can sign up for one, both, or neither

## Route Enforcement
1. Meta tags: <meta name="robots" content="noindex, nofollow"> on /speaking, /events, /media
2. Sitemap.xml: Exclude /speaking, /events, /media; include /read-the-draft
3. Robots.txt: No Disallow rules for hidden routes

## Responsive Behavior
- Full-screen drawer on all breakpoints
- Hamburger button on mobile/tablet, persistent or toggle on desktop
- Touch targets ≥44px × 44px
- Preserve responsive states (desktop/tablet/mobile)

## Deliverables
- Updated navigation component (full-screen drawer, 8 items)
- Before/after comparison screenshots
- Component specification with all states
```text
### Output Format

Claude produces a Markdown specification with:

1. **Updated Navigation Structure** (Markdown/pseudo-code)
```text
   Navigation Menu (8 items - Full-Screen Drawer):
   - Home (/) [link, active state, hover state]
   - About (/about) [link, active state, hover state]
   - Book (/book) [link, active state, hover state; has internal link to /read-the-draft]
   - Journal (/journal) [link, active state, hover state]
   - Podcast (/podcast) [link, active state, hover state]
   - Newsletter (/newsletter) [link, active state, hover state; email signup]
   - Waitlist (/waitlist) [link, active state, hover state; email signup]
   - Contact (/contact) [link, active state, hover state]

   Internal Routing (not in menu):
   - Read the Draft (/read-the-draft) [linked from Book page, in sitemap.xml]

   Hidden Routes (not in menu, but accessible with noindex):
   - Speaking (/speaking) [internal access only, noindex applied]
   - Events (/events) [internal access only, noindex applied]
   - Media (/media) [internal access only, noindex applied]
```text
2. **Menu Architecture Specification**
```markdown
   ### Menu Type & Trigger
   - Type: Full-screen overlay drawer
   - Trigger: Hamburger button (mobile/tablet)
   - Trigger: Persistent drawer or hamburger toggle (desktop)
   - Close: X button, tap outside, or ESC key

   ### Menu Behavior
   - Opens full-screen (mobile: 100% width/height overlay)
   - Lists 8 items in vertical stack
   - Each item: tap to navigate, close menu after selection
   - Smooth animation: slide-in from edge (0.3s ease)
```text
3. **Email List Configuration**
```markdown
   ### Waitlist (/waitlist)
   - Signup form for early access to book
   - CTA text: "Get Early Access to the Book"
   - Success message: "Check your email for early access"
   - In navigation: Yes

   ### Newsletter (/newsletter)
   - Signup form for general updates
   - CTA text: "Get Writing Updates & Announcements"
   - Success message: "Welcome! Check your email to confirm"
   - In navigation: Yes
   - Cross-promote: Can offer "Also join waitlist?" option

   ### List Separation
   - Treat as separate lists in email platform
   - Users can sign up for Waitlist only, Newsletter only, or both
   - Do not auto-enroll Waitlist subscribers to Newsletter (user choice)
```text
4. **Route Enforcement Specification**
```markdown
   ### Meta Tag Implementation
   Add to each hidden route page header:
   <meta name="robots" content="noindex, nofollow">

   Applied to:
   - /speaking page header
   - /events page header
   - /media page header

   ### Robots.txt Specification
   No changes required. Confirm:
   - No `Disallow` rules for /speaking, /events, /media
   - (Disallow would prevent crawlers from fetching these pages)

   ### Sitemap.xml Specification
   Remove these entries:
   - <loc>https://thisonetimeonacid.com/speaking</loc>
   - <loc>https://thisonetimeonacid.com/events</loc>
   - <loc>https://thisonetimeonacid.com/media</loc>

   Keep this entry:
   - <loc>https://thisonetimeonacid.com/read-the-draft</loc>
```text
5. **Responsive States Specification**
```markdown
   ### Desktop Navigation (≥1024px)
   - Display: Full-screen drawer (hamburger trigger or persistent sidebar)
   - Drawer: Overlay or sidebar panel (designer choice)
   - Items: 8 items in vertical stack
   - Spacing: Consistent padding/margins for touch targets (≥44px)
   - Animation: Smooth slide-in (0.3s ease)

   ### Tablet Navigation (768–1023px)
   - Display: Full-screen drawer (hamburger trigger)
   - Drawer: Full-width overlay panel
   - Items: 8 items in vertical stack, adjusted font size for tablet viewport
   - Touch target: ≥44px × 44px for menu button and items
   - Animation: Smooth slide-in from left (0.3s ease)

   ### Mobile Navigation (<768px)
   - Display: Hamburger button + full-screen overlay drawer
   - Drawer: 100% width/height overlay
   - Items: 8 items stacked vertically, full-width touch targets
   - Close button: X icon, top-right of drawer
   - Animation: Slide-in from left or top (0.3s ease)
   - Tap outside drawer: Closes menu
```text
6. **Before/After Comparison**
```markdown
   ### Before (Current State)
   Navigation: 4-item popover or horizontal bar
   Items: Home, About, Book, Contact
   Menu type: Dropdown/popover or horizontal bar

   ### After (Updated State)
   Navigation: 8-item full-screen drawer
   Items: Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact
   Menu type: Full-screen overlay drawer

   Changes:
   - ✅ Changed menu type from popover to full-screen drawer
   - ✅ Added: Journal (/journal)
   - ✅ Added: Podcast (/podcast)
   - ✅ Added: Newsletter (/newsletter)
   - ✅ Added: Waitlist (/waitlist)
   - ✅ Kept: Home, About, Book, Contact
   - ✅ Removed from visible menu: Speaking, Events, Media (now hidden with noindex)
   - ✅ Internal link added: Book → /read-the-draft (page navigation, not in menu)
   - ✅ Email lists separated: Waitlist vs. Newsletter (user choice)
   - ✅ Responsive states preserved (mobile/tablet/desktop)
   - ✅ Applied route enforcement: noindex meta tags + sitemap.xml exclusion
```text
7. **Component Definition** (Markdown format)
```markdown
   ### Navigation Component Specification

   **Component Name**: NavigationDrawer (or Navigation)

   **Props**:
   - items: MenuItem[] (8 items for public menu)
   - currentRoute: string
   - onNavigate: (route: string) => void
   - isOpen: boolean (drawer open/close state)
   - onClose: () => void

   **States**:
   - default: Normal appearance
   - hover: Item background changes on hover (desktop/tablet)
   - active: Current route highlighted with accent color
   - focus: Keyboard focus indicator (2px outline)
   - loading: Optional loading state during navigation

   **Touch/Click Behavior**:
   - Tap item: Navigate to route, close drawer
   - Tap close (X): Close drawer without navigation
   - Tap outside: Close drawer
   - ESC key: Close drawer

   **Responsive Behavior**:
   - Mobile (<768px): Full-screen overlay, hamburger trigger
   - Tablet (768–1023px): Full-screen drawer, hamburger trigger
   - Desktop (≥1024px): Persistent drawer or hamburger trigger (designer choice)

   **Accessibility**:
   - Menu items have descriptive labels
   - Keyboard navigation: Tab/Shift+Tab through items, Enter/Space to select
   - Focus management: Focus trapped in drawer when open
   - ARIA: role="navigation", aria-label="Main menu"
```text
### Validation Criteria

Claude output is VALID when:
- ✅ All 9 acceptance criteria (CR-1.1–CR-1.9) can be verified from output
- ✅ Navigation menu shows exactly 8 items (Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact)
- ✅ Menu is full-screen drawer (not popover or horizontal bar)
- ✅ Responsive behavior documented for all 3 breakpoints (mobile <768px, tablet 768–1023px, desktop ≥1024px)
- ✅ Email list strategy documented: Waitlist vs. Newsletter (separate lists, user choice)
- ✅ Internal routing documented: Book → /read-the-draft (page link, not in menu)
- ✅ Route enforcement specified: Meta tags on /speaking, /events, /media
- ✅ Sitemap.xml changes documented: Remove 3 hidden routes, keep /read-the-draft
- ✅ Robots.txt confirmed free of Disallow rules for hidden routes
- ✅ Before/after comparison clearly shows transition from 4-item to 8-item menu
- ✅ Component definition includes all required props, states, responsive behavior, touch behavior, and accessibility
- ✅ Touch target sizing specified (≥44px × 44px)
- ✅ No unintended side effects or accidental removals

### Error Handling

**If menu component name is unknown**:
- Use generic "Navigation" or "NavigationDrawer" as the component name
- Document assumption: "Component location/naming to be confirmed in implementation phase"

**If new pages (Journal, Podcast, Newsletter, Waitlist) don't exist yet**:
- Provide specification for page structure anyway
- Document: "Page creation is a prerequisite; specification assumes pages exist at specified routes"
- Flag: "Coordinate with development team to create pages before menu implementation"

**If responsive breakpoints differ from spec**:
- Use the specified breakpoints (768px, 1024px)
- Document any conflicts with existing design system
- Recommend: "Align design system breakpoints before finalizing implementation"

**If email platform doesn't support separate lists**:
- Document current capability
- Recommend: "Verify email platform can maintain separate Waitlist and Newsletter lists"
- Fallback: "If not possible, combine as single list with segmentation option"

**If sitemap.xml format unknown**:
- Provide generic XML format example
- Document: "Exact sitemap.xml implementation by development team"
- Example format:
```xml
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
```text
<url>
```text
      <loc>https://thisonetimeonacid.com/</loc>
      <lastmod>2026-01-01</lastmod>
```text
</url>
```text
```text
<!-- ... other URLs ... -->
```text
```text
<!-- EXCLUDE these: /speaking, /events, /media -->
```text
```text
<!-- INCLUDE this: /read-the-draft -->
```text
  </urlset>
```text
---

## Error Handling

**Issue: Hidden routes still appear in navigation menu**
- Verify component structure in Figma (routes may be in child components)
- Check if component instance is overriding the main component
- Regenerate with explicit route identifiers: "/speaking", "/events", "/media"
- Confirm removal during responsive testing (mobile, tablet, desktop)

**Issue: New pages (Journal, Podcast, Newsletter, Waitlist) don't exist**
- Flag to development team: "These pages must be created before navigation implementation"
- Provide page specifications for each:
  - /journal: Blog/writing archive
  - /podcast: Podcast episodes (if applicable)
  - /newsletter: Email signup for general updates
  - /waitlist: Email signup for early book access
- Coordinate timeline with dev team

**Issue: Drawer doesn't close after navigation**
- Check onClick handler on menu items
- Verify ESC key handler is attached to drawer
- Ensure close button (X) is functional on all screen sizes

**Issue: Enforcement strategy conflicts with other configs**
- Document the conflict with ⚠️ notation
- Mark for resolution in implementation phase
- Do not ignore—flag for team review
- Example conflict: robots.txt Disallow rules would prevent noindex from being read

**Issue: Responsive states broken after changes**
- Check that menu items don't break layout on small screens
- Verify hamburger button is accessible on mobile/tablet
- Re-test touch targets (≥44px × 44px) on all screen sizes
- Verify breakpoint triggers (768px, 1024px) still work
- Test full-screen drawer doesn't overflow on small viewports

**Issue: Sitemap.xml entries incorrect**
- Verify exact URL format matches your site structure
- Confirm removed entries: /speaking, /events, /media
- Confirm kept entry: /read-the-draft (is in sitemap, just not in menu)
- Check for duplicate entries after removal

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
- Navigation component updated in Figma (8 visible items in full-screen drawer)
- Menu changed from popover to full-screen drawer
- Added items: Journal, Podcast, Newsletter, Waitlist
- Internal routing: Book → /read-the-draft (page link, not in menu)
- Email lists: Waitlist and Newsletter as separate signup options
- Approved enforcement applied (noindex meta tags on /speaking, /events, /media + sitemap.xml exclusion; no robots.txt Disallow)
- Before/after comparison generated (showing transition from 4-item to 8-item menu)
- All acceptance criteria (CR-1.1 through CR-1.9) verified
- No unintended side effects (other navigation items intact)
- Responsive states tested and working (mobile <768px, tablet 768–1023px, desktop ≥1024px)
- Touch targets meet WCAG AA (≥44px × 44px)
- Team can review and approve the changes

---

## Deliverables Checklist

When Prompt 1 execution is complete, provide:

1. **Updated Figma Component**
   - Navigation drawer shows 8 items (Home, About, Book, Journal, Podcast, Newsletter, Waitlist, Contact)
   - Full-screen overlay menu (mobile/tablet) or persistent/toggle drawer (desktop)
   - Responsive states intact (mobile, tablet, desktop)
   - Touch-friendly (≥44px × 44px targets)

2. **Route Enforcement Rules**
   - Meta tags documented for each hidden route (/speaking, /events, /media)
   - Robots.txt confirmed free of Disallow rules for hidden routes
   - Sitemap.xml changes documented (remove 3 hidden; keep /read-the-draft)

3. **Email List Configuration**
   - Waitlist page specification (/waitlist)
   - Newsletter page specification (/newsletter)
   - Separate list strategy documented
   - Cross-promotion strategy (optional)

4. **Internal Routing**
   - Book page includes link to /read-the-draft
   - /read-the-draft included in sitemap.xml (discoverable, just not in menu)

5. **Before/After Comparison**
   - Screenshot showing original navigation (4-item popover or old structure)
   - Screenshot showing updated navigation (8-item full-screen drawer)
   - Visual diff highlighting added items and menu type change

6. **Validation Report**
   - Checklist confirming all 9 acceptance criteria met (CR-1.1 through CR-1.9)
   - Responsive testing results (mobile, tablet, desktop)
   - Any conflicts or issues documented with ⚠️ notation
   - Touch target sizing verified

---

## Next Steps (After Prompt 1)

Once Prompt 1 is complete and approved:

- **Define Newsletter Page** (scope: form design, email list integration, messaging)
- **Plan Read the Draft Page** (scope: determine content structure, layout, design)
- **Prompt 2A** can execute independently (Design System Baseline Export)
- **Prompt 2B** can execute independently (Navigation Design Specification — updated with full-screen drawer)
- **Prompt 3A** can execute independently (Reader Access Copy & Forms)

Prompts 3B and 3C are also unblocked and ready when needed.

---

## Dependencies & Prerequisites

Before Prompt 1 can execute fully:

**Must exist:**
- Figma file with current navigation component
- Route structure defined (/journal, /podcast, /newsletter, /waitlist)
- Design baseline (Space Grotesk, Inter; 9-color palette)

**Nice to have:**
- Current sitemap.xml structure (to understand format)
- Current robots.txt (to verify no Disallow rules)
- Email platform details (to confirm separate list support)
