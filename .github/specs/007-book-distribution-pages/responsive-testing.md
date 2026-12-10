# Responsive Design Testing

**Spec 007: Book Distribution Pages**
**T052: Responsive testing across all breakpoints**

---

## Breakpoints Tested

| Device Class | Width | Height | Test Focus |

|--------------|-------|--------|-----------|
| **Mobile** | 375px | 812px | Stack, touch, full-width |

| **Tablet** | 768px | 1024px | 2-column, side nav |
| **Desktop** | 1024px | 768px | 3-column, sticky |

| **Wide** | 1440px | 900px | Max-width constraints |

---

## Mobile (<768px) Checklist

### Pages
- [ ] `/read-the-draft` - Full width, stacked form
- [ ] `/newsletter` - Full width form
- [ ] `/ebook` - TOC hamburger menu, single column
- [ ] Error pages - Centered content, full width

### Form Elements
- [ ] Input fields: 100% width, 44px height
- [ ] Buttons: Full width, 44px height
- [ ] Labels: Stacked above inputs
- [ ] Validation: Text message below field

### Navigation
- [ ] TOC: Hidden by default, hamburger toggle
- [ ] Menu: Full-width overlay on open
- [ ] Escape closes menu
- [ ] Previous/Next: Full-width buttons, stacked

### Touch Targets
- [ ] All buttons: 44×44px minimum
- [ ] All links: 44px height minimum
- [ ] Spacing: 8px minimum between targets
- [ ] No hover-only interactions

### Content
- [ ] Text: Readable at 16px+
- [ ] Line height: 1.6+ for readability
- [ ] No horizontal scroll
- [ ] Images: Responsive (max-width: 100%)
- [ ] Spacing: 1rem margins

---

## Tablet (768-1023px) Checklist

### Pages
- [ ] `/ebook` - Two column: TOC sidebar + content
- [ ] TOC width: ~280px fixed
- [ ] Content: Flexible, left of TOC
- [ ] No menu hamburger (show by default)

### Layout
- [ ] Forms: Max-width 500px, centered
- [ ] Content: Max-width 700-800px
- [ ] Sidebars: 280-320px fixed width
- [ ] Adequate spacing: 2rem gutters

### Navigation
- [ ] TOC always visible (desktop style)
- [ ] No menu toggle needed
- [ ] Smooth scroll behavior

### Interaction
- [ ] All buttons: 44px height
- [ ] Touch targets: Proper spacing
- [ ] Tap interactions: Responsive

---

## Desktop (≥1024px) Checklist

### Pages
- [ ] `/ebook` - Three column: TOC + content + sidebar
- [ ] TOC sticky, scrolls with page
- [ ] Main content: Centered, 700-800px max
- [ ] Secondary sidebar: Optional info

### Layout
- [ ] Forms: Max-width 600px, centered
- [ ] Content: Max-width 900px
- [ ] Gutters: 2-3rem for breathing room
- [ ] White space: Generous spacing

### Navigation
- [ ] TOC sticky on left
- [ ] Scroll position preserved
- [ ] Hover states: Visible
- [ ] Focus indicators: 2px outline

### Performance
- [ ] Page load: <3 seconds
- [ ] Interactions: <500ms response
- [ ] No layout shift on load
- [ ] Images: Lazy loaded if applicable

---

## Cross-Breakpoint Testing

### Orientation Changes
- [ ] Portrait to landscape: Layout reflows
- [ ] Landscape to portrait: Layout reflows
- [ ] No content lost
- [ ] Touch targets remain 44px

### Zoom
- [ ] 100% zoom: Normal appearance
- [ ] 150% zoom: Readable, scrollable
- [ ] 200% zoom: Still functional
- [ ] No stuck overflow (horizontal)

### Font Scaling
- [ ] 100% system font: Normal
- [ ] 125% system font: Text larger, layout holds
- [ ] 150% system font: Still readable
- [ ] No text clipping

### Dark Mode
- [ ] All sizes: Dark mode works
- [ ] Text contrast: 4.5:1 maintained
- [ ] Buttons: Visible and clickable
- [ ] Transitions: Smooth

---

## Component-Specific Testing

### Forms (Mobile/Tablet/Desktop)
- [ ] Email input: Full width on mobile
- [ ] First name: Optional stacks below
- [ ] Submit button: Full width on mobile
- [ ] Error messages: Visible inline
- [ ] Focus ring: Visible on all inputs
- [ ] Labels: Properly associated

### Buttons
- [ ] Primary: 44px height minimum
- [ ] Secondary: 44px height minimum
- [ ] Text: Center-aligned
- [ ] Icons: Sized appropriately
- [ ] Touch targets: 44×44px or larger

### Navigation/TOC
- **Mobile:**
  - [ ] Hamburger toggle 44×44px
  - [ ] Menu full-width overlay
  - [ ] Escape closes menu
- **Tablet:**
  - [ ] TOC sidebar 280px
  - [ ] No toggle (always visible)
  - [ ] Scrollable within viewport
- **Desktop:**
  - [ ] TOC sticky position
  - [ ] 280-320px width
  - [ ] Scroll with page

### Chapter Content
- **Mobile:**
  - [ ] Single column, full width
  - [ ] Responsive images
  - [ ] No horizontal scroll
- **Tablet:**
  - [ ] 2-column layout
  - [ ] TOC left, content right
  - [ ] Adequate gutters
- **Desktop:**
  - [ ] Content centered (700-800px max)
  - [ ] TOC sticky on left
  - [ ] Proper alignment

### Empty States
- [ ] Icons: Visible and proportional
- [ ] Text: Readable at all sizes
- [ ] Buttons: Proper size and spacing
- [ ] Mobile: Full width if applicable

---

## Testing Procedure

### Setup
```bash
# 1. Start dev server
npm run dev

# 2. Open Chrome DevTools (F12)
# 3. Click device toggle (Cmd+Shift+M)

# 4. Test viewport sizes
```text
### Manual Testing Devices (If Available)
- [ ] iPhone SE (375px)
- [ ] iPad (768px)
- [ ] iPad Pro (1024px)
- [ ] Desktop/Laptop (1440px)

### Browser Compatibility
- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+

---

## Performance Checks

### Mobile Loading
- [ ] First Contentful Paint (FCP): <2s
- [ ] Largest Contentful Paint (LCP): <2.5s
- [ ] Cumulative Layout Shift (CLS): <0.1
- [ ] Speed Index: <3.5s

### Interactions
- [ ] First Input Delay (FID): <100ms
- [ ] Interaction to Next Paint (INP): <200ms
- [ ] Form submission: <1s
- [ ] Navigation: <500ms

### Browser DevTools
```javascript
// Performance API checks
window.performance.timing.loadEventEnd - window.performance.timing.navigationStart
// Should be <3000ms
```text
---

## Screenshot Locations

Document screenshots at each breakpoint:
- [ ] 375px: Newsletter form
- [ ] 375px: Ebook reader mobile
- [ ] 768px: Ebook reader tablet
- [ ] 1024px: Ebook reader desktop
- [ ] 1440px: Ebook wide layout

---

## Sign-Off Checklist

**Mobile Testing (<768px):**
- [ ] Completed by: _____________**
- [ ] Date: **___________**
- [ ] Issues found: **___________**

**Tablet Testing (768-1023px):**
- [ ] Completed by: **___________**
- [ ] Date: **___________**
- [ ] Issues found: **___________**

**Desktop Testing (≥1024px):**
- [ ] Completed by: **___________**
- [ ] Date: **___________**
- [ ] Issues found: **___________**

**All Breakpoints Passed:** **_____________

---

**Status:** Ready for staging deployment
