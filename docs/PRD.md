# Product Requirements Document — Electrician Company Website

Version: 1.0
Status: Draft for review
Owner: Product / Build team
Related docs: `reference.md`, `docs/brand/*`, `docs/structure/*`, `docs/build/*`, `claude.md`

---

## 1. Overview

### 1.1 Problem Statement
A local electrical services company needs a professional, trustworthy website to convert visitors into phone calls and quote requests. The site must communicate credibility (licensed, insured, experienced), make emergency service unmissable, and load fast on mobile.

### 1.2 Product Vision
A modern, fast, mobile-first marketing site that positions the company as the trusted local electrical expert — built so that a visitor who lands on any page can reach a human in one tap, 24/7.

### 1.3 Goals (v1)
1. Generate qualified leads via phone calls and quote form submissions
2. Make **emergency service (24/7)** discoverable from every page
3. Build trust through credentials, reviews, and real project proof
4. Rank locally for core service keywords (SEO baseline)
5. Load fast (Lighthouse 95+, FCP < 1.5s) and pass WCAG AA

### 1.4 Non-Goals (v1)
- No database, logins, CMS admin, or complex backend
- No full hub-and-spoke mega-menu (no content depth yet — keep flat nav)
- No dark mode
- No blog/careers/gallery/FAQ (Phase 2, see §9)

---

## 2. Target Users & Personas

| Persona | Needs | Conversion Goal |
|---------|-------|-----------------|
| **Homeowner** (urgent) | Power out, sparking, no time to compare | Click-to-call, "Emergency" CTA |
| **Homeowner** (planned) | Panel upgrade, EV charger, lighting; wants price estimate | Free quote form |
| **Small business owner** | Office wiring, tenant improvements, retrofit; wants proof of past work | Contact / project portfolio |
| **Trust-averse caller** | Wants license #, insurance, reviews, years in business visible before calling | Call after seeing credentials |

Key insight: visitors decide to call based on **credibility signals** (license, reviews, years) more than feature lists. Every section must reinforce trust.

---

## 3. Scope & Information Architecture

### 3.1 Page Inventory (v1)
| Page | Route | Priority |
|------|-------|----------|
| Home | `/` | P0 |
| Services | `/services` | P0 |
| Services — Residential | `/services/residential` | P1 |
| Services — Commercial | `/services/commercial` | P1 |
| Services — Emergency | `/services/emergency` | P0 |
| About | `/about` | P1 |
| Contact | `/contact` | P0 |

### 3.2 Navigation Model
**Flat top-level nav** (honest for current content depth, per `reference.md §5`):
`Home · Services · About · Contact`

- **Utility top bar:** phone number (click-to-call) + "24/7 Emergency" line
- **Header CTA:** "Get a Free Quote" button (always visible)
- **Footer:** full nav repeat + service links + contact card + license info + hours + legal
- **Sticky header** on scroll with shadow (design-system.md: 64px desktop / 56px mobile)

### 3.3 URL Rules (from `docs/structure/site-map.md`)
- Lowercase, hyphens for spaces, no special chars
- Max 2 levels deep
- All routes map to `.html` files at build (GitHub Pages)

---

## 4. Design System (Source of Truth)

Derived from `docs/brand/*` and validated with UI/UX design intelligence (**Trust & Authority** pattern — light + dark mode ready, but v1 ships light only).

### 4.1 Color Tokens
| Role | Hex | Usage |
|------|-----|-------|
| Primary (Electric Blue) | `#0066CC` | CTAs, links, highlights |
| Dark Navy | `#1A2332` | Header, footer, dark sections, hero overlay |
| Background | `#FFFFFF` | Default page bg |
| Muted surface (Light Gray) | `#F3F4F6` | Section bg, cards |
| Warm Gray | `#6B7280` | Body text, secondary |
| Accent (Safety Yellow) | `#FFD100` | Emergency/attention accents |
| Success Green | `#10B981` | Success states, badges |
| Alert Red | `#EF4444` | Errors, **Emergency CTA** |

Rules: 60/30/10 split (neutral / navy / accent); CTAs only Electric Blue or Safety Yellow; buttons stay flat (no gradients); all text contrast ≥ 4.5:1.

### 4.2 Typography
- Headings: **Lexend** (700/600), Body: **Source Sans 3** (400)
- Scale and mobile adjustments per `docs/brand/design-system.md` (H1 48→32px, etc.)
- Load via Google Fonts with `display=swap`

### 4.3 Spacing, Radius, Shadows
- Base unit 4px; tokens `xs→4xl` from design-system.md (hero spacing 96px)
- Radius: 4px buttons, 8px cards, 12px large cards, full pills
- Shadows: `sm/md/lg/xl` tokens from design-system.md; card hover = lg shadow + `translateY(-2px)`

### 4.4 Motion
- Micro-interactions 150–300ms, ease-out
- Animated stat counters, smooth stat reveal, subtle hover lifts
- Respect `prefers-reduced-motion`
- No layout-shifting hover states

### 4.5 Icons & Imagery
- Lucide icon set (consistent stroke weight, 24px default / 20px in buttons)
- No emoji as icons
- WebP throughout; hero 1920×1080, thumbnails 400×300, team 400×400
- Every image needs alt text; below-fold images lazy-loaded

---

## 5. Homepage — Section-by-Section

Reference: `docs/structure/components.md` + `reference.md §3` (reuse the strongest Rosendin patterns at smaller scale).

1. **Hero** — full-bleed background image (WebP poster; optional video), dark navy→blue gradient overlay, one bold value-prop headline, subheadline, primary CTA **"Get a Free Quote"** + secondary **"Call Now"**, small trust badges (Licensed & Insured · 24/7 Emergency)
2. **Emergency Callout** — Alert Red banner strip with "24/7 Emergency Service" + click-to-call (repeats the emergency signal early; CTA repetition pattern from reference.md)
3. **Services Overview** — 4–6 Service Cards in a grid (Residential, Commercial, Emergency + specifics), each with icon, H3, 1–2 sentence description, "Learn More" link
4. **Stats Bar** — 3 large numeric stats, pure typography (e.g. 15+ yrs · 5,000+ jobs · 24/7), animated counters, no icons
5. **Trust / Credibility Block** — licenses & certifications, insurance, review badges, before/after project samples (Trust & Authority style: credentials, metrics, badges)
6. **Featured Projects** — 3–4 Project Cards: location, project name, service type, key meta (Client/GC where relevant), "View Details" link
7. **Testimonials** — 3–5 review cards with name, location, star rating, short quote; photo + name + role for authenticity
8. **About Preview** — short story + photo + secondary CTA to `/about`
9. **Service Area** — short text or lightweight map placeholder + covered locations
10. **Final CTA Banner** — Dark Navy or Electric Blue bg, headline, subtext, phone + quote CTA
11. **Footer** — full sitemap repeat, contact card (phone, email, address, hours), license line, social icons, copyright

### Conversion notes
- Primary CTA repeated in ~4 placements down the page (never rely on a single top CTA)
- Social proof (testimonials/stats) always appears **before** the main conversion ask
- Click-to-call is available on every screen (mobile sticky call bar optional)

---

## 6. Reusable Component Library

Per `docs/structure/components.md`, keep each as a prop-driven Astro component:

| Component | Props | Notes |
|-----------|-------|-------|
| `Header.astro` | navItems, phone, cta | Sticky, mobile hamburger |
| `Hero.astro` | image/video, headline, sub, ctas, badges | Dark gradient overlay |
| `ServiceCard.astro` | icon, title, description, link, variant | Lift hover |
| `StatsBar.astro` | stats[{value,label}] | Animated counter, no icons |
| `ProjectCard.astro` | image, title, location, meta[], link | Trust-rich metadata |
| `TestimonialCard.astro` | quote, name, location, rating, photo? | |
| `CTABanner.astro` | bg, headline, subtext, cta | Blue or navy |
| `TrustBadge.astro` | icon, title, text | Hero/about/footer |
| `EmergencyBar.astro` | phone | Red strip, always visible on Home |
| `ContactForm.astro` | fields | See §7 |
| `Footer.astro` | nav, services, contact, legal | Doubles as sitemap |

**Data-driven content:** nav + services + testimonials + stats live in `src/data/*.json` so header nav and footer can render from the same source of truth (avoids duplicating IA in two places — `reference.md §5`).

---

## 7. Key Interactions & Forms

### 7.1 Contact Form (`/contact` + quote modal optional)
Fields: Name, Email, Phone, Service dropdown, Message. 
- 44px touch-friendly inputs, `inputmode` set appropriately (numeric for phone)
- Inline validation, clear error states (Alert Red border), success confirmation
- No backend: use Formspree (or Netlify Forms) form endpoint; `.env` gitignored
- Client-side validation + graceful error handling; never a blank frozen UI

### 7.2 Click-to-Call
- `tel:` links everywhere the phone appears
- Mobile sticky bottom bar: **"Call Now"** + **"Get Quote"** (touch-friendly, 44px+ targets)

### 7.3 Sticky Header
- Shadow on scroll; nav links 16px/500; logo left; CTA right

---

## 8. Technical Requirements

Stack (per `docs/build/tech-stack.md`): **Astro (static export) + Tailwind CSS + Lucide + Google Fonts (Lexend/Source Sans 3)**, deployed to **GitHub Pages** via GitHub Actions.

- Mobile-first CSS (default mobile → `md:`/`lg:` breakpoints; never desktop-first)
- Inline critical CSS, defer non-critical; lazy-load below-fold images
- Viewport meta `width=device-width, initial-scale=1`
- No render-blocking JS; total initial bundle < 100KB
- Semantic HTML, skip-to-content link, focus-visible states, ARIA labels
- SEO: unique titles, meta descriptions, OG + Twitter cards, canonical, JSON-LD LocalBusiness (license #, service area, hours, phone)
- Accessible tap targets ≥ 44px

### 8.1 Performance Targets
| Metric | Target |
|--------|--------|
| Lighthouse | ≥ 95 |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Layout shift (CLS) | ~0 |
| Initial JS bundle | < 100KB |

---

## 9. Phased Roadmap

**Phase 1 (v1 — this PRD):** Home, Services (+ Residential/Commercial/Emergency), About, Contact; core components; emergency + quote CTAs; SEO + performance baseline.

**Phase 2 (post-launch):** `/gallery`, `/faq`, `/blog`, `/careers`, `/privacy`, `/terms`; light hub nav only if content depth justifies it; reviews syndication.

---

## 10. Success Metrics

- Phone calls (click-to-call) per month — primary KPI
- Quote form submissions per month
- Emergency-line clicks (separately tracked)
- Average position for top 5 local keywords
- Bounce rate on Services pages (< 50% target)
- Lighthouse perf score maintained ≥ 95

---

## 11. Acceptance Criteria (Definition of Done)

- [ ] All v1 pages render correctly on 375px / 768px / 1024px / 1440px
- [ ] Click-to-call + quote form work end-to-end (test form on mobile)
- [ ] Emergency service contactable from every page
- [ ] Lighthouse ≥ 95 (perf, a11y, best practices); WCAG AA satisfied
- [ ] All images WebP, alt text present, below-fold lazy-loaded
- [ ] No layout shift, no render-blocking JS above the fold
- [ ] Header nav and footer render from the same data source
- [ ] SEO meta + JSON-LD present on all pages
- [ ] Deploy to GitHub Pages via CI; post-deploy checklist from `docs/build/deployment.md` passes
