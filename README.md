# SandBoxLife Wiki

Official knowledge base for the SandBoxLife dual-engine platform.

## 🚀 Quick Start

### Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Visit http://localhost:4321
```

### Production Build

```bash
# Build for production
bun run build

# Preview production build
bun run preview
```

## 📁 Project Structure

```
sandboxlife-wiki/
├── src/
│   ├── components/     # Astro components (Navigation, ThemeToggle, etc.)
│   ├── content/        # Markdown documentation files
│   ├── layouts/        # Page layout templates
│   ├── pages/          # Route pages
│   ├── styles/         # Global CSS and design tokens
│   └── utils/          # Helper functions
├── public/             # Static assets (favicon, images)
└── dist/               # Production build output
```

## 🎨 Design System

### Theme: "Ascended Scholar"
- **Dark Mode** (default): Deep black with gold accents
- **Light Mode**: Light grey with blue accents
- **Typography**: Cinzel (headings) + Inter (body)
- **Glassmorphism**: iOS26-inspired frosted glass effects

### Color Palette

**Dark Mode:**
- Background: `#0a0a0a`
- Text: `#f5f5f7`
- Accent: `#fbbf24` (Gold)

**Light Mode:**
- Background: `#f5f5f7`
- Text: `#1d1d1f`
- Accent: `#0071e3` (Blue)

## 🛠️ Tech Stack

- **Framework**: Astro 5.x
- **Styling**: Pure CSS with CSS Variables
- **Icons**: Lucide Icons
- **Animations**: GSAP
- **Content**: Markdown with MDX support
- **Build**: Vite + Terser (minification)

## 📝 Content Management

### Adding New Pages

1. Create markdown file in `src/content/docs/[category]/`
2. Add frontmatter:
   ```yaml
   ---
   title: "Page Title"
   description: "Brief summary"
   category: "product"
   order: 1
   ---
   ```
3. Navigation updates automatically from file structure

### Content Guidelines

- Max 1500 words per page
- Use frontmatter for metadata
- Cross-link related pages
- Include code examples in fenced blocks
- Add alt text to images

## 🚢 Deployment

### Build Output

The production build generates static files in `dist/`:

```bash
bun run build
```

### Deployment Options

**Vercel** (Recommended):
```bash
npm i -g vercel
vercel
```

**Netlify**:
- Connect GitHub repo
- Build command: `bun run build`
- Publish directory: `dist`

**Cloudflare Pages**:
- Connect GitHub repo
- Build command: `bun run build`
- Output directory: `dist`

### Environment Variables

Set `PUBLIC_SITE_URL` for production:
```
PUBLIC_SITE_URL=https://wiki.sandboxlife.com
```

## ⚡ Performance

### Optimizations

- ✅ HTML minification
- ✅ CSS minification
- ✅ JavaScript minification (Terser)
- ✅ Code splitting (GSAP in separate chunk)
- ✅ CSS inlining for small stylesheets
- ✅ Console.log removal in production
- ✅ Content collection caching

### Bundle Sizes

- Initial JS: ~75KB (gzipped: ~29KB)
- CSS: Inlined for critical path
- Images: Optimized on build

## 🔍 SEO

- ✅ Sitemap generation (`/sitemap.xml`)
- ✅ Robots.txt
- ✅ Open Graph meta tags
- ✅ Twitter Card meta tags
- ✅ Semantic HTML
- ✅ Accessible navigation

## 📱 Responsive Design

- **Mobile**: < 768px (hamburger menu)
- **Tablet**: 768px - 1023px (sidebar navigation)
- **Desktop**: 1024px+ (full sidebar navigation)

## 🎯 Features

- **Sidebar Navigation**: Clean, accessible navigation with logo
- **Theme Toggle**: Dark/light mode with smooth transitions
- **Search**: Ready for Pagefind integration
- **Table of Contents**: Auto-generated from headings
- **Breadcrumbs**: Auto-generated from URL structure
- **Reading Progress**: Visual progress indicator
- **Mobile Menu**: Full-screen overlay with animations

## 📚 Documentation Categories

- **Product**: Platform overview, methodology, technical specs
- **Strategy**: Brand positioning, personas, messaging
- **Market Intelligence**: Competitive analysis, market gaps
- **Sales & Fundraising**: Pitch decks, investor outreach
- **Marketing & Content**: Video scripts, press releases, social calendar
- **Resources**: Technical specs, validation timeline

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf dist .astro node_modules
bun install
bun run build
```

### CSS Not Loading

Ensure CSS files are imported in `BaseLayout.astro`:
```astro
import '../styles/global.css';
import '../styles/glassmorphism.css';
import '../styles/typography.css';
import '../styles/components.css';
```

## 📄 License

Proprietary - SandBoxLife

---

*Built with ❤️ using Astro*
