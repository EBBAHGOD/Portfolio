# Design Guidelines for Samuel Ebbah's Portfolio

## Design Approach
**Selected Approach:** Dark Theme with Bold Red Accents
- Modern, professional dark-themed portfolio with striking red and black color scheme
- Inspired by creative agency portfolios with artistic brushstroke elements
- Balance professional credibility with creative boldness

## Color Palette
**Primary Colors:**
- **Red:** #DC2626 (primary actions, accents, headlines, brushstrokes)
- **Black/Dark Gray:** #0A0A0A to #1A1A1A (backgrounds, surfaces)
- **White:** #F5F5F5 (text, high contrast elements)

**Supporting Colors:**
- Dark Gray-900: #111827 (card backgrounds, elevated surfaces)
- Gray-700: #374151 (borders, subtle dividers)
- Gray-400: #9CA3AF (secondary text)
- Gray-600: #4B5563 (muted text)

**Color Usage Strategy:**
- Dark backgrounds throughout (black to dark gray gradients)
- Red for CTAs, hover states, section accents, and decorative brushstrokes
- White/light gray for text (high contrast for readability)
- Subtle gray variations for depth and hierarchy

## Typography System
**Font Families:**
- **Headlines:** Inter (Bold 700-800 weights)
- **Body Text:** Inter (Regular 400, Medium 500)

**Type Scale:**
- Hero Headline: text-5xl to text-7xl (bold, white)
- Section Headers: text-3xl to text-4xl (bold, white)
- Subsection Titles: text-xl to text-2xl (semibold, white)
- Body: text-base to text-lg (gray-300)
- Small Text: text-sm (gray-400)

## Decorative Elements
**Brushstroke SVGs:**
- Abstract circular brushstroke shapes behind hero profile image
- Red color (#DC2626) with low opacity (10-20%)
- Positioned absolutely behind circular profile photo
- Multiple overlapping strokes for artistic effect
- Should not interfere with text readability

## Layout System
**Spacing Primitives:**
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8, gap-12 for grids
- Container: max-w-6xl to max-w-7xl centered

**Grid Strategy:**
- Services: 3-column grid (lg), 2-column (md), 1-column (mobile)
- Portfolio: 3-column grid layout
- Timeline: Vertical layout with alternating sides

## Component Library

### Navigation
- Fixed top navbar with logo (name) on left
- Dark background (black/dark gray) with white text
- Red underline/highlight on active/hover states
- Mobile: Hamburger menu

### Hero Section
- Dark gradient background (black to dark gray)
- Large circular profile image with decorative red brushstroke SVGs behind it
- Stats badge: "10+ Years Experience"
- Large project/client counters: "285+ Projects / 190+ Clients"
- Bold tagline in white
- Red CTA button

### About/Services Section
- Dark background with subtle variations
- Service cards with dark gray backgrounds
- Red icons/accents
- White headings, gray body text
- Hover: subtle elevation and red glow

### Experience Timeline
- Vertical timeline with red accent line
- Timeline dots in red
- Dark card backgrounds for each experience
- White headings, gray descriptions

### Portfolio Grid
- 3-column responsive grid
- Dark project cards with colored accents
- Project images with dark overlays
- Hover: red border/glow effect

### Testimonials
- Dark background
- Circular avatars
- Quote marks in red
- White text for quotes, gray for attribution

### Contact Section
- Dark background
- Simple email subscription form
- Red CTA button
- White text

### Footer
- Black background
- White text with red accents on hover
- Social icons with red hover states

## Animations & Interactions
- **Smooth Scrolling:** Enabled
- **Fade-in on Scroll:** Subtle entrance animations (0.3s)
- **Hover Effects:**
  - Buttons: red glow/elevation
  - Cards: subtle lift with red accent
  - Links: red underline
- **Transitions:** Keep under 0.4s

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Accessibility
- High contrast white text on dark backgrounds
- Red accents provide visual interest without compromising readability
- All interactive elements have focus states (red outline)
- Semantic HTML structure
