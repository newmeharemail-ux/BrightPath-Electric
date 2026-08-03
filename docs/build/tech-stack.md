# Tech Stack — Electrician Company

## Recommended Stack

### Option A: Static Site (Recommended)
**Framework:** Astro or Next.js (Static Export)
**Styling:** Tailwind CSS
**Hosting:** GitHub Pages
**Why:** Fast, simple, no server needed, perfect for business sites

### Option B: React SPA
**Framework:** React + Vite
**Styling:** Tailwind CSS
**Hosting:** GitHub Pages (with HashRouter)
**Why:** If you want React ecosystem but simpler

## Decision: Astro (Recommended)

### Why Astro?
1. **Zero JS by default** — Fastest possible load times
2. **Simple** — No complex build setup
3. **GitHub Pages native** — Static output, no config needed
4. **Component-based** — Use React components if needed
5. **Perfect for content sites** — Which is what this is

### Stack Details

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Astro | Static-first, fast, simple |
| Styling | Tailwind CSS | Rapid development, consistent |
| Components | Astro components + React islands | Interactive where needed |
| Icons | Lucide Astro | Clean, consistent icons |
| Images | Astro Image | Optimized, lazy loaded |
| Fonts | Google Fonts (Inter) | Free, professional |
| Forms | Netlify Forms or Formspree | No backend needed |
| Analytics | Plausible or Umami | Privacy-friendly, simple |

## Project Structure

```
electrician-site/
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero/
│   │   ├── services/
│   │   └── team/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ServiceCard.astro
│   │   ├── StatsBar.astro
│   │   ├── TestimonialCard.astro
│   │   ├── CTASection.astro
│   │   ├── ContactForm.astro
│   │   └── TrustBadge.astro
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ServiceLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── services/
│   │   │   ├── index.astro
│   │   │   ├── residential.astro
│   │   │   ├── commercial.astro
│   │   │   └── emergency.astro
│   │   └── [...slug].astro
│   ├── styles/
│   │   └── global.css
│   └── data/
│       ├── services.json
│       └── testimonials.json
├── astro.config.mjs
├── tailwind.config.cjs
├── package.json
└── README.md
```

## Key Dependencies

```json
{
  "dependencies": {
    "astro": "^4.0.0",
    "@astrojs/tailwind": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "lucide": "^0.300.0",
    "sharp": "^0.33.0"
  }
}
```

## Build Commands

```bash
# Development
npm run dev

# Build
npm run build

# Preview production build
npm run preview

# Deploy (GitHub Pages)
npm run deploy
```

## Performance Targets
- Lighthouse score: 95+
- First contentful paint: < 1.5s
- Largest contentful paint: < 2.5s
- No layout shift
- Total bundle: < 100KB (initial load)

## Why NOT Next.js?
- Overkill for a simple business site
- Requires more configuration
- React overhead for mostly static content
- GitHub Pages deployment is slightly more complex

## Why NOT WordPress?
- Security concerns
- Performance issues
- Maintenance overhead
- Hosting costs
