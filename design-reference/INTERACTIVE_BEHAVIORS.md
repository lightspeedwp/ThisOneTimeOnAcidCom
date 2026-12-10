# Interactive Elements & Behaviors

**Live Site:** https://thisonetimeonacid.com  
**Analysis Date:** 2026-12-10  
**Method:** Visual inspection + pattern analysis

---

## 🎯 Interactive Elements to Test

### Navigation & Menu

**Desktop (1440px+):**
- [ ] Navigation inline at top (horizontal layout)
- [ ] Hover states on nav links
- [ ] Active/current page indication
- [ ] Transition speed for hover effects

**Tablet (768-1023px):**
- [ ] Navigation collapse behavior
- [ ] Hamburger menu appears
- [ ] Drawer slide direction (left/right)
- [ ] Menu close animation

**Mobile (<768px):**
- [ ] Hamburger button (☰) visible
- [ ] Click hamburger → fixed drawer slides in
- [ ] Drawer width: 80vw max 320px (per spec)
- [ ] Focus containment (Tab wraps inside drawer)
- [ ] Close button on drawer
- [ ] Drawer background overlay opacity
- [ ] Animation timing (smooth/snappy)

**Tests to Run:**
```text
1. Click hamburger on mobile
2. Verify drawer width constraint
3. Try Tab key - focus should not escape drawer
4. Click overlay → drawer closes
5. Press Escape → drawer closes
```text

---

### Buttons & CTAs

**"Read the draft" button:**
- [ ] Background color (magenta/pink)
- [ ] Hover state (brighter? darker?)
- [ ] Active state (pressed?)
- [ ] Disabled state (if applicable)
- [ ] Focus outline (keyboard navigation)
- [ ] Transition speed
- [ ] Cursor type (pointer)

**"Preview draft request" button:**
- [ ] Same styles as above
- [ ] Form submission behavior
- [ ] Loading state (spinner? disabled?)
- [ ] Success state (message?)
- [ ] Error state (validation?)

**"Preview newsletter signup" button:**
- [ ] Same patterns as above
- [ ] Email validation feedback
- [ ] Inline error messages

**Style attributes to extract:**
```text
- background-color
- color (text)
- border-radius
- padding (inner spacing)
- border (if any)
- box-shadow (if any)
- transition (hover effect speed)
- cursor
- min-width / min-height (touchable 44×44px)
- font-weight
- font-size
```text

---

### Form Inputs

**Email inputs (text, placeholder, focus):**
- [ ] Background color (dark input on dark background)
- [ ] Border style & color
- [ ] Border color on focus
- [ ] Text color (white/light)
- [ ] Placeholder text color
- [ ] Padding (vertical, horizontal)
- [ ] Border-radius
- [ ] Font size
- [ ] Focus outline / box-shadow
- [ ] Cursor type (text)
- [ ] Transition on focus

**Example fields to test:**
- `/read-the-draft` → Email input
- `/waitlist` → Email input
- `/contact` → Name, Email, Organisation, Message fields
- `/newsletter` → Email input

**Tests to run:**
```text
1. Click input → focus state appears
2. Type text → see real-time feedback
3. Clear text → undo color changes
4. Tab through form → focus order correct
5. Submit empty → error message appears
```text

---

### Links & Navigation

**Body links (a tags):**
- [ ] Color (default)
- [ ] Color on hover
- [ ] Underline (yes/no)
- [ ] Underline on hover
- [ ] Transition speed
- [ ] Cursor (pointer)

**Footer links:**
- [ ] Same styles as body links
- [ ] Column layout on desktop vs. mobile

---

### Cards & Containers

**Episode preview cards (Podcasts page):**
- [ ] Border color (magenta/purple outline)
- [ ] Border width
- [ ] Background color
- [ ] Hover state (scale? shadow? color change?)
- [ ] Padding / spacing
- [ ] Image aspect ratio
- [ ] Text layout within card

**Book grid cards (About page, 6 paths):**
- [ ] Card layout (flex? grid?)
- [ ] Hover effect (lift? glow? darken?)
- [ ] Transition timing
- [ ] Icon color / size
- [ ] Text alignment
- [ ] Spacing between cards

---

### Animations & Transitions

**Page transitions:**
- [ ] Do pages fade in/out?
- [ ] Scroll behavior on page load?
- [ ] Parallax effects?
- [ ] Lazy-loaded images fade in?

**Hover animations:**
- [ ] Button hover duration (200ms? 300ms? 500ms?)
- [ ] Link underline animation?
- [ ] Card hover scale/shadow?

**Scroll animations:**
- [ ] Do elements animate as they enter viewport?
- [ ] Fade in / slide up effects?
- [ ] Timing on scroll events?

---

### Responsive Breakpoints

**Key breakpoints to verify:**
- [ ] 1440px (desktop hero)
- [ ] 1024px (desktop → tablet)
- [ ] 768px (tablet → mobile)
- [ ] 375px (mobile)

**Changes to document:**
```text
Breakpoint | Navigation | Layout | Spacing | Typography
-----------|------------|--------|---------|-------------
1440px     | Inline     | 2–3 col| Large   | 48px+ H1
768px      | Drawer     | 2 col  | Medium  | 36px+ H1
375px      | Drawer     | 1 col  | Compact | 28px+ H1
```text

---

## 🧪 Testing Checklist

### Keyboard Navigation (WCAG 2.2)
- [ ] Tab through entire page
- [ ] Focus visible on all interactive elements
- [ ] Focus order logical (top to bottom, left to right)
- [ ] No focus trap (unless modal)
- [ ] Escape key closes modals/drawers
- [ ] Enter key submits forms
- [ ] Space bar activates buttons

### Touch Targets (Mobile)
- [ ] All clickable elements 44×44px minimum
- [ ] Button text readable
- [ ] Form inputs easy to tap
- [ ] Menu drawer easy to close

### Color Contrast (WCAG 2.2)
- [ ] Text on button: 4.5:1 ratio
- [ ] Text on background: 4.5:1 ratio
- [ ] Link text vs. body text distinguishable
- [ ] Focus indicators high contrast (6:1+)

### Form Validation
- [ ] Email format validated
- [ ] Error messages clear
- [ ] Error text color distinguishable (not color-only)
- [ ] Success confirmation visible

---

## 📊 Extracted Patterns (from screenshots)

### Colors Observed
```text
Primary Accent (Buttons):  #FF1493 (magenta) or #E91E8C (hot pink)
Secondary Accent:          #CCFF00 or #DFFF00 (lime-yellow)
Dark Background:           #0a0a0a or #000000 (nearly black)
Secondary Dark:            #4a0e4e or #3d1543 (dark purple)
Text (Primary):            #FFFFFF (white)
Text (Secondary):          #CCCCCC or #999999 (light gray)
Input Border:              #CCCCCC or matching secondary
Focus Border:              #FF1493 (magenta, same as accent)
```text

### Typography Observed
```text
Display (H1):              Space Grotesk, bold, 48px+, uppercase/mixed-case
Heading (H2):              Space Grotesk, bold, 32px+
Heading (H3):              Space Grotesk, bold, 24px
Body:                      Inter, regular, 16-18px, line-height 1.6
Small:                     Inter, regular, 14px
Monospace (labels):        Courier/monospace, 12px (for menu numbers)
```text

### Spacing Observed
```text
Section padding:           40px+ (desktop), 24px (mobile)
Card margin:               24px (desktop), 16px (mobile)
Button padding:            12px 24px (height ~44px)
Input padding:             12px 16px
Gap between items:         24px (desktop), 16px (mobile)
Grid columns:              1 (mobile), 2 (tablet), 2-3 (desktop)
```text

### Border Radius Observed
```text
Buttons:                   32px (full pill shape)
Cards:                     8px or 12px (subtle)
Inputs:                    4px or 8px
```text

---

## ✅ Next Steps

1. **Manual Testing:** Open https://thisonetimeonacid.com in Chrome, test each section
2. **Dev Tools Inspection:** Use Chrome DevTools to inspect actual computed styles
3. **Document Findings:** Record actual values for each interactive element
4. **Create Token Map:** Match observed values to token names (color-accent-pink, spacing-24, etc.)

---

## 🎯 Success Criteria for 1A-2

After testing, you should have:
- [ ] 40+ CSS property values extracted
- [ ] All 7 token categories documented (colors, spacing, typography, shadows, borders, z-index, transitions)
- [ ] Responsive breakpoint changes identified
- [ ] Form validation patterns captured
- [ ] Animation/transition timings recorded
- [ ] Accessibility notes (focus states, contrast ratios)

---
