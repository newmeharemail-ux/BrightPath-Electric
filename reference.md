# Rosendin.com — Site Structure & Build Reference

Source: https://www.rosendin.com/
Purpose: Reference doc for rebuilding a similar corporate/B2B site structure (nav, IA, homepage layout, component patterns) using Claude Code.

---

## 1. Platform & Tech Stack

- **CMS:** WordPress, custom-coded theme (not a page builder — assets live at `/wp-content/themes/rosendin/`)
- **Built by:** External dev agency (credited in footer as "Site By")
- **Analytics:** Google Tag Manager (GTM) — single container loaded site-wide, all tracking routed through it rather than hardcoded scripts
- **Consent management:** Full CMP (Cookie Management Platform) with categorized consent:
  - Functional (always active)
  - Preferences
  - Statistics
  - Marketing
  - Includes vendor list, "Manage options," "Manage services," and a persistent "Manage Consent" modal
- **Meta/SEO setup:**
  - Standard OG tags (title, description, image, type, locale)
  - Twitter card: `summary_large_image`
  - Canonical URL set
  - `robots`: index, follow, max-image-preview:large
  - Mobile viewport locked (`user-scalable=no`, `shrink-to-fit=no`)
  - `HandheldFriendly: true`, `msapplication-TileImage` for legacy support
- **Logo handling:** 4 logo variants swapped via CSS/JS — standard, mark-only, white, white-mark (for light/dark header states on scroll)

---

## 2. Information Architecture

Primary nav = 5 items. Each top-level item is a **hub page** with an Overview + 3–6 child pages. This is a mega-menu / hub-and-spoke structure.

```
Who We Are
├── Overview
├── Mission, Vision & Values
├── History
├── Our Team
├── Safety
└── What Sets Us Apart

What We Do
├── Overview
├── Project Portfolio
├── Services
├── Delivery Methods
└── Market Sectors (11 sub-pages)
    ├── Audio / Visual Systems
    ├── Biotech / Pharma
    ├── Commercial
    ├── Data Centers
    ├── Education
    ├── Energy
    ├── Entertainment
    ├── Healthcare
    ├── Institutional
    ├── Semiconductor
    └── Transportation

Join Our Team
├── Overview
├── Apply Now
├── Benefits
├── Recruiting Events
└── Training & Education

Newsroom
├── Overview
├── News & Insights
├── Awards + Rankings
├── Video Gallery
├── Media Kit
└── Newsletters

Contact
├── General Inquiries
├── Office Locations
├── Trade Partners
└── 24/7 Emergency
```

**Secondary/utility nav items (top bar, not in mega-menu):**
- Community
- Employee-Owned
- Contact (shortcut)

**Footer nav** repeats the full sitemap (all hubs + children) plus:
- Social links (LinkedIn, Instagram, Facebook, YouTube)
- Office contact card (HQ address, phone, "Office Details" link)
- Related brand/sister links: Modular Power Solutions, The Rosendin Foundation
- Legal: Privacy Policy, EEO Policy Statement, Accessibility, Manage Cookies Consent, En Español

---

## 3. Homepage — Section-by-Section Layout

1. **Hero**
   - Full-bleed background video (with poster image fallback) or hero image
   - One bold value-proposition headline (3-part rhythm: "Building Quality. Building Value. Building People.")
   - Single primary CTA ("Learn More") anchor-linking to next section

2. **Mission Statement Block**
   - Short paragraph (founding year, positioning, values) next to two overlapping/offset images
   - Secondary CTA linking to Mission/Vision/Values page

3. **Core Values Grid**
   - 5 cards, each with: icon/background texture image, short title ("We Care," "We Listen," etc.), 1–2 sentence description

4. **"At a Glance" Stats Bar**
   - 3 large numeric stats with source/label underneath (e.g. ranking #, award #, count)
   - No imagery needed — pure typographic credibility signal
   - Paired with 2 supporting project images alongside

5. **Careers/Recruiting Push**
   - Image + persuasive copy block aimed at candidates
   - CTA ("Apply Now")

6. **Secondary Careers CTA**
   - Segmented CTA for two audience types (e.g. "Trade Professionals" / "Other Professionals") — tab or toggle pattern

7. **Recent Recognition**
   - 3 press/award logos, each with headline + source publication
   - Links to full Awards & Rankings page

8. **Featured Projects**
   - 4 project cards, each showing: location, project name, Client, GC (general contractor), Architect (where applicable), "View Project" link
   - Link to full Project Portfolio

9. **News Feed ("What's New")**
   - 5 auto-pulled posts, each tagged by type (Blog / Press Release), headline, short excerpt, "Read Article" link
   - Link to full News & Insights page

10. **Social Mentions Block**
    - "@CompanyHandle Mentions" section (likely a social feed embed/widget)

11. **Footer**
    - Full nav sitemap repeat
    - Social icons
    - Office contact card
    - Sister brand links
    - Legal links
    - Copyright line

12. **Cookie Consent Modal** (overlay, not in normal flow)

---

## 4. Reusable Component Patterns Worth Replicating

| Component | Pattern | Why it works |
|---|---|---|
| Stats bar | 3 large numbers, no icons, just label + source | Instant credibility, cheap to build |
| Project card | Location + Name + Client/GC/Architect metadata + CTA | Specificity = trust, works for any B2B portfolio |
| Values grid | 5 cards, consistent icon + 1-liner + short body | Scannable culture/brand statement |
| Hub nav | Overview page + 3–6 children per top-level item | Only worth it once there's real content depth (10+ pages); avoid on smaller sites — flat nav is more honest |
| CTA repetition | Same/similar CTA appears 3–4 times down page in different framing | Never rely on one CTA at the top |
| News feed | Typed content (Blog/Press Release) + excerpt + "Read Article" | Keeps blog and PR visually distinct while sharing one feed |
| Footer | Full sitemap + contact card + legal + sister brands | Footer doubles as secondary navigation, not just legal boilerplate |

---

## 5. Notes for Claude Code Build

- Recommend replicating this as a component-based structure (React/Next.js or similar) with each homepage section as its own component: `Hero`, `MissionBlock`, `ValuesGrid`, `StatsBar`, `CareersCTA`, `RecognitionBlock`, `ProjectsGrid`, `NewsFeed`, `Footer`.
- Nav should be data-driven (a single JSON/config object listing hubs + children) so mega-menu and footer sitemap can both render from the same source of truth — avoids duplicating nav content in two places.
- Stats bar and Project cards are the two highest-leverage components to reuse across future client builds — keep them generic/prop-driven (label, value, source / location, name, meta-fields, link).
- Skip full hub-and-spoke nav complexity unless the client has genuine content depth; default to a flat top-level nav for smaller builds.