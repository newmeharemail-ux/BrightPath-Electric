# Reusable Components — Electrician Company

## Core Components

### 1. Header/Navigation
- Logo (left)
- Nav links (right)
- Mobile hamburger menu
- CTA button ("Call Now" or "Get Quote")
- Sticky on scroll with shadow

### 2. Hero Section
- Background image or video
- Overlay (dark gradient)
- Headline (H1)
- Subheadline
- Primary CTA button
- Optional: Secondary CTA or trust badge

### 3. Service Card
- Icon or image
- Service name (H3)
- Short description (1-2 sentences)
- "Learn More" link
- Hover effect (lift + shadow)

### 4. Stats Bar
- 3-4 stat blocks
- Large number (animated counter)
- Label underneath
- Optional: Icon

**Example:**
```
15+        |  5,000+      |  24/7
Years      |  Jobs Done   |  Emergency
Experience |              |  Service
```

### 5. Testimonial Card
- Quote text
- Customer name
- Location or project type
- Star rating (optional)
- Photo (optional)

### 6. Project/Portfolio Card
- Before/After or single image
- Project title
- Service type
- Location
- "View Details" link

### 7. CTA Banner
- Background color (Electric Blue or Dark Navy)
- Headline
- Subtext
- CTA button
- Optional: Phone number

### 8. Contact Form
- Name field
- Email field
- Phone field
- Service dropdown
- Message textarea
- Submit button
- Success/error states

### 9. Footer
- Logo
- Quick links (nav repeat)
- Service links
- Contact info (phone, email, address)
- Business hours
- Social media icons
- License info
- Copyright

### 10. Trust Badge
- Icon or image
- Title (e.g., "Licensed & Insured")
- Short text
- Used in hero, about, or footer

## Page Templates

### Home Page
1. Hero
2. Services overview (card grid)
3. Stats bar
4. About preview
5. Testimonials
6. CTA banner
7. Footer

### Service Page
1. Hero (service-specific)
2. Service description
3. What's included (list)
4. Benefits
5. Related services
6. CTA
7. Footer

### About Page
1. Hero
2. Company story
3. Team section
4. Licenses/certs
5. Service area
6. CTA
7. Footer

### Contact Page
1. Hero
2. Contact form + info side by side
3. Map
4. Business hours
5. Emergency callout
6. Footer

## Component Props Pattern
Each component should accept props for:
- Content (text, images)
- Styling variants (color, size)
- Behavior (links, actions)
- Accessibility (aria labels, alt text)

Example:
```jsx
<ServiceCard
  icon={<Zap />}
  title="Panel Upgrades"
  description="Modernize your electrical panel..."
  link="/services/panel-upgrades"
  variant="default" // or "featured", "minimal"
/>
```
