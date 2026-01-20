# Deployment Guide

## 🚀 Production Build

The wiki is optimized and ready for production deployment.

### Build Statistics

- **Total Size**: ~1.1MB
- **HTML Pages**: 24 pages
- **JavaScript**: 1 bundle (~73KB, gzipped: ~28KB)
- **CSS**: 3 files (inlined for critical path)
- **Build Time**: ~3 seconds

### Pre-Deployment Checklist

- [x] All pages build successfully
- [x] Sitemap generated (`/sitemap.xml`)
- [x] Robots.txt configured
- [x] HTML minified
- [x] CSS minified
- [x] JavaScript minified (Terser)
- [x] Console.logs removed
- [x] Code splitting (GSAP in separate chunk)
- [x] SEO meta tags added
- [x] Responsive design tested

## 📦 Build Output

The production build is in `dist/` directory:

```bash
bun run build
```

All static files are ready to deploy:
- HTML pages (minified)
- CSS (minified, inlined where appropriate)
- JavaScript (minified, code-split)
- Assets (images, fonts)
- Sitemap.xml
- Robots.txt

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Zero-config deployment:**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect GitHub repo in Vercel dashboard
```

**Vercel Settings:**
- Framework Preset: Astro
- Build Command: `bun run build`
- Output Directory: `dist`
- Install Command: `bun install`

**Environment Variables:**
```
PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Option 2: Netlify

**Via Netlify Dashboard:**
1. Connect GitHub repository
2. Build settings:
   - Build command: `bun run build`
   - Publish directory: `dist`
3. Deploy

**Via Netlify CLI:**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**netlify.toml** (optional):
```toml
[build]
  command = "bun run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: Cloudflare Pages

1. Connect GitHub repository
2. Build settings:
   - Build command: `bun run build`
   - Build output directory: `dist`
   - Root directory: `/`
3. Deploy

### Option 4: Static Hosting (Any CDN)

Upload `dist/` folder contents to:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- GitHub Pages
- Any static hosting service

## 🔧 Post-Deployment

### 1. Update Sitemap URL

If your domain differs from `wiki.sandboxlife.com`, update:

```typescript
// src/pages/sitemap.xml.ts
const baseUrl = 'https://your-actual-domain.com';
```

Or set environment variable:
```
PUBLIC_SITE_URL=https://your-domain.com
```

### 2. Verify Deployment

Check these URLs:
- ✅ `https://your-domain.com/` (Homepage)
- ✅ `https://your-domain.com/sitemap.xml` (Sitemap)
- ✅ `https://your-domain.com/robots.txt` (Robots)
- ✅ `https://your-domain.com/docs/product/overview` (Sample page)

### 3. Performance Testing

Run Lighthouse audit:
```bash
# Install Lighthouse CLI
npm i -g lighthouse

# Test
lighthouse https://your-domain.com --view
```

**Target Scores:**
- Performance: 95+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

### 4. Search Engine Submission

Submit sitemap to:
- Google Search Console: `https://your-domain.com/sitemap.xml`
- Bing Webmaster Tools: `https://your-domain.com/sitemap.xml`

## 🔒 Security Headers

Add these headers in your hosting provider:

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

## 📊 Monitoring

### Analytics

Add analytics to `BaseLayout.astro`:

```astro
<!-- Google Analytics -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking

Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Vercel Analytics (if using Vercel)

## 🚨 Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf dist .astro node_modules
bun install
bun run build
```

### Styles Not Loading

Ensure CSS imports in `BaseLayout.astro`:
```astro
import '../styles/global.css';
import '../styles/glassmorphism.css';
import '../styles/typography.css';
import '../styles/components.css';
```

### 404 Errors

- Check `dist/` contains all HTML files
- Verify routing in `src/pages/`
- Check `src/content/docs/` structure

### Performance Issues

- Check bundle sizes in build output
- Verify images are optimized
- Check for large dependencies
- Use Lighthouse to identify bottlenecks

## 📝 Maintenance

### Updating Content

1. Edit markdown files in `src/content/docs/`
2. Commit changes
3. Push to trigger deployment (if CI/CD set up)
4. Or rebuild and redeploy manually

### Adding New Pages

1. Create markdown in `src/content/docs/[category]/`
2. Add frontmatter
3. Rebuild: `bun run build`
4. Deploy

### Updating Dependencies

```bash
bun update
bun run build
# Test locally
bun run preview
# Deploy
```

## ✅ Production Checklist

Before going live:

- [ ] All pages accessible
- [ ] Sitemap working
- [ ] Robots.txt configured
- [ ] Theme toggle working
- [ ] Mobile navigation working
- [ ] All links functional
- [ ] Images loading
- [ ] Fonts loading
- [ ] No console errors
- [ ] Lighthouse scores meet targets
- [ ] SEO meta tags present
- [ ] Analytics configured (if needed)
- [ ] Error tracking set up (if needed)
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] CDN configured (if applicable)

---

**Ready to deploy!** 🎉

Your production build is in `dist/` and ready to upload to any static hosting service.
