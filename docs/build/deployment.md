# Deployment Guide — GitHub Pages

## Prerequisites
- Node.js 18+ installed
- GitHub account
- Git installed

## Initial Setup

### 1. Create GitHub Repository
```bash
# Name it appropriately
# Example: electrician-site or company-name.github.io
```

### 2. Configure Astro for GitHub Pages
In `astro.config.mjs`:
```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yourusername.github.io',
  base: '/repo-name',
  output: 'static',
});
```

### 3. Package.json Scripts
```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

## Deployment Methods

### Method A: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Method B: Manual Deploy
```bash
# Build
npm run build

# Install gh-pages
npm install -g gh-pages

# Deploy
gh-pages -d dist
```

## Custom Domain Setup

### 1. Buy Domain
- Namecheap, Google Domains, or Cloudflare

### 2. Configure DNS
Add these DNS records:
```
Type  | Name | Value
A     | @    | 185.199.108.153
A     | @    | 185.199.109.153
A     | @    | 185.199.110.153
A     | @    | 185.199.111.153
CNAME | www  | yourusername.github.io
```

### 3. Add CNAME File
Create `public/CNAME` with your domain:
```
www.yourdomain.com
```

### 4. Update astro.config.mjs
```javascript
export default defineConfig({
  site: 'https://www.yourdomain.com',
  // Remove base if using apex domain
});
```

## Environment Variables
No environment variables needed for static site.

If using forms (Formspree/Netlify):
- Create `.env` (gitignored)
- Add form endpoint
- Reference in contact form

## Post-Deployment Checklist
- [ ] Site loads correctly
- [ ] All links work
- [ ] Images load
- [ ] Forms submit
- [ ] Mobile responsive
- [ ] SEO meta tags present
- [ ] Favicon loads
- [ ] Custom domain works (if applicable)
- [ ] SSL certificate active (automatic with GitHub Pages)

## Updating the Site
Just push to main branch. GitHub Actions will auto-deploy.

```bash
git add .
git commit -m "Update content"
git push origin main
```

## Troubleshooting

### Site not loading
- Check repository name matches `base` in config
- Ensure `index.html` is in root of `dist/`
- Check GitHub Pages is enabled in repo settings

### 404 errors
- Check all internal links
- Ensure `base` is correct in config
- Check file paths are correct

### Images not loading
- Ensure images are in `public/images/`
- Check paths start with `/` or use `import`
- Verify image optimization is working
