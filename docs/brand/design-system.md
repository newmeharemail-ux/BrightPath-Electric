# Design System — Electrician Company

## Typography

### Font Stack
- **Primary (Headings):** 'Inter', system-ui, sans-serif
- **Secondary (Body):** 'Inter', system-ui, sans-serif
- **Monospace (if needed):** 'JetBrains Mono', monospace

### Type Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 48px / 3rem | 700 | 1.1 |
| H2 | 36px / 2.25rem | 700 | 1.2 |
| H3 | 28px / 1.75rem | 600 | 1.3 |
| H4 | 22px / 1.375rem | 600 | 1.4 |
| Body | 16px / 1rem | 400 | 1.6 |
| Small | 14px / 0.875rem | 400 | 1.5 |
| Caption | 12px / 0.75rem | 400 | 1.4 |

### Mobile Adjustments
- H1: 32px → 48px
- H2: 28px → 36px
- H3: 22px → 28px

## Spacing System
Base unit: 4px

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Icon gaps, tight spacing |
| sm | 8px | Small padding, margins |
| md | 16px | Card padding, gaps |
| lg | 24px | Section padding |
| xl | 32px | Large gaps |
| 2xl | 48px | Section spacing |
| 3xl | 64px | Major section breaks |
| 4xl | 96px | Hero spacing |

## Border Radius
- **None:** 0px — Sharp edges (rare)
- **Small:** 4px — Buttons, inputs
- **Medium:** 8px — Cards, containers
- **Large:** 12px — Modals, large cards
- **Full:** 9999px — Pills, badges

## Shadows
- **sm:** 0 1px 2px rgba(0,0,0,0.05)
- **md:** 0 4px 6px rgba(0,0,0,0.1)
- **lg:** 0 10px 15px rgba(0,0,0,0.1)
- **xl:** 0 20px 25px rgba(0,0,0,0.15)

## Layout

### Grid
- **Max width:** 1200px
- **Columns:** 12
- **Gutter:** 24px
- **Breakpoints:**
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

### Container
- Padding: 16px mobile, 24px tablet, 32px desktop

## Components

### Buttons
- **Primary:** Electric Blue bg, white text, 12px vertical padding, 24px horizontal
- **Secondary:** Transparent bg, Electric Blue border, Electric Blue text
- **Emergency:** Alert Red bg, white text (for urgent CTAs)

### Cards
- White background
- Border radius: 8px
- Shadow: md
- Padding: 24px
- Hover: lift effect (shadow: lg, translateY: -2px)

### Forms
- Input height: 44px (touch-friendly)
- Border: 1px solid Warm Gray
- Focus ring: 2px Electric Blue
- Error state: Alert Red border

### Navigation
- Height: 64px desktop, 56px mobile
- Background: White (scroll: add shadow)
- Logo: Left-aligned
- Links: Right-aligned, 16px, weight 500

## Icons
- Use Lucide icons or Heroicons
- Size: 24px default, 20px in buttons, 32px in features
- Color: Inherit from text color

## Images
- **Hero:** 1920x1080, WebP format
- **Thumbnails:** 400x300, WebP
- **Team photos:** Square, 400x400
- Always include alt text
- Lazy load below fold

## Accessibility
- Minimum contrast ratio: 4.5:1 (text)
- Focus visible on all interactive elements
- Skip to main content link
- ARIA labels on icons and buttons
