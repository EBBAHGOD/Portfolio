# Design Guidelines for Samuel Ebbah's Portfolio

## Design Approach
**Selected Approach:** Reference-Based (Drawing from Modern Portfolio Standards)
- Inspiration: Minimalist portfolio sites with bold color usage (similar to creative agency portfolios)
- Balance professional credibility with creative boldness through strategic use of red and black

## Color Palette
**Primary Colors:**
- **Red:** #DC2626 (primary actions, accents, headlines)
- **Black:** #0A0A0A (text, backgrounds, headers)
- **Supporting Colors:**
  - White: #FFFFFF (backgrounds, contrast)
  - Gray-50: #F9FAFB (subtle section backgrounds)
  - Gray-900: #111827 (secondary text)

**Color Usage Strategy:**
- Red for CTAs, hover states, section accents, and underlines
- Black for navigation, text, and footer
- White/light gray for main content backgrounds
- Create high contrast for professional feel

## Typography System
**Font Families:**
- **Headlines:** Inter or Poppins (Bold 700-800 weights)
- **Body Text:** Inter or system fonts (Regular 400, Medium 500)

**Type Scale:**
- Hero Headline: text-5xl to text-7xl (bold)
- Section Headers: text-3xl to text-4xl (bold)
- Subsection Titles: text-xl to text-2xl (semibold)
- Body: text-base to text-lg
- Small Text: text-sm

## Layout System
**Spacing Primitives:**
- Use Tailwind spacing: 4, 6, 8, 12, 16, 20, 24 for consistency
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8, gap-12 for grids
- Container: max-w-6xl to max-w-7xl centered

**Grid Strategy:**
- Services: 3-column grid (lg), 2-column (md), 1-column (mobile)
- Portfolio: 3-column masonry/grid layout
- Companies: 4-6 logos per row, responsive

## Component Library

### Navigation
- Fixed top navbar with logo (name) on left
- Navigation links centered or right-aligned
- Black background with white text
- Red underline on active/hover states
- Mobile: Hamburger menu with smooth slide-in

### Hero Section
- Full-width section with subtle gradient (black to dark gray)
- Large, bold headline: "Crafting Apps, Automations, and Seamless User Experiences"
- Subtitle: "20+ Mobile Apps | 50+ Web Apps | 12+ Companies"
- Prominent red CTA button ("Hire Me" or "View My Work")
- Optional: Subtle animated background pattern or geometric shapes in red/black

### About Me
- Two-column layout (desktop): Image/graphic left, text right
- Clean white background
- Red accent line or border element
- Stats highlighted: "20+ Mobile Apps, 50+ Web Apps, 12+ Companies"

### Services Section
- Light gray background (contrast from white)
- 5 service cards in grid format
- Each card: Icon (red), title (black, bold), description
- Subtle hover effect: slight lift and red border/shadow

### Portfolio Grid
- 3-column responsive grid
- Project cards with: image placeholder, title, brief description
- Hover effect: overlay with red accent and "View Project" text
- Clean borders, rounded corners (rounded-lg)

### Companies Section
- White background
- Heading: "Companies I've Worked With"
- Logo grid: grayscale logos with subtle spacing
- Hover: color/opacity change

### Contact Section
- Black background with white/red accents
- Two-column layout: Form left, contact info right
- Form fields: clean, bordered inputs with red focus states
- Submit button: red background, white text
- Social icons: white with red hover

### Footer
- Black background
- Simple copyright text
- Optional: Quick links to sections
- Social media icons (red on hover)

## Animations & Interactions
- **Smooth Scrolling:** Enabled for anchor navigation
- **Fade-in on Scroll:** Subtle entrance animations for sections (0.3s duration)
- **Hover Effects:**
  - Buttons: slight scale (1.05) and shadow
  - Portfolio cards: overlay reveal
  - Service cards: lift effect
  - Links: red underline expand
- **No Heavy Animations:** Keep transitions under 0.4s, no complex parallax

## Images
**Hero Section:**
- Optional: Abstract geometric pattern or subtle tech-themed background
- If using image: dark, professional workspace or abstract red/black design

**Portfolio Items:**
- Placeholder project screenshots or app mockups
- Consistent aspect ratio (16:9 or 4:3)
- High-quality, professional images

**About Me:**
- Professional headshot or creative illustration
- Optional: Additional graphics showing tech stack or workflow

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

## Performance Considerations
- Lazy load portfolio images
- Optimize all images (WebP format)
- Minimal JavaScript for animations
- Fast-loading font subset
- Include favicon (red/black "SE" monogram)

## Accessibility
- High contrast red/black/white ensures readability
- All interactive elements have focus states (red outline)
- Form labels clearly associated with inputs
- Alt text for all images
- Semantic HTML structure