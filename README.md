# SandBoxLife Wiki

![SandBoxLife Logo](public/sandboxlife-logo.png)

Official knowledge base for the SandBoxLife dual-engine behavioral analytics platform.

## 🎯 Overview

SandBoxLife Wiki is a glassmorphism-styled documentation site built with [Astro](https://astro.build/) and designed with a fantasy RPG meets health-tech aesthetic. It serves as the central knowledge base for the SandBoxLife platform—covering product documentation, strategy, market intelligence, sales materials, and marketing content.

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+

### Installation

```bash
# Clone and install dependencies
bun install

# Start development server
bun run dev
```

Visit [http://localhost:4321](http://localhost:4321)

### Build

```bash
# Build for production
bun run build

# Preview production build
bun run preview
```

Static output is generated in the `dist/` directory.

## 📁 Project Structure

```
wiki-SBL/
├── public/                     # Static assets
│   ├── sandboxlife-logo.png    # Brand logo
│   └── favicon.svg             # Site favicon
├── src/
│   ├── components/             # Reusable Astro components
│   │   ├── Breadcrumb.astro    # Auto-generated breadcrumbs
│   │   ├── Navigation.astro    # Sidebar navigation
│   │   ├── StatCard.astro      # Metric display cards
│   │   ├── TableOfContents.astro # Page TOC with scroll spy
│   │   └── ThemeToggle.astro   # Dark/light mode switcher
│   ├── content/
│   │   └── docs/               # All documentation markdown
│   │       ├── product/        # Product overview, methodology
│   │       ├── strategy/       # Brand messaging, personas
│   │       ├── market-intelligence/  # Competitive analysis
│   │       ├── sales-fundraising/    # Pitch deck, investor outreach
│   │       ├── marketing-content/    # Video scripts, press, social
│   │       └── resources/      # Technical specs, timeline
│   ├── layouts/
│   │   └── BaseLayout.astro    # Main page layout
│   ├── pages/
│   │   ├── index.astro         # Home page
│   │   ├── 404.astro           # Error page
│   │   └── docs/[...slug].astro # Dynamic doc routes
│   ├── styles/                 # Global CSS
│   │   ├── global.css          # CSS variables, resets
│   │   ├── glassmorphism.css   # Glass effect classes
│   │   ├── typography.css      # Font styles
│   │   └── components.css      # Utility classes
│   └── utils/
│       └── navigation.ts       # Navigation tree structure
├── astro.config.mjs            # Astro configuration
├── package.json                # Dependencies
└── tsconfig.json               # TypeScript config
```

## 📖 Content Categories

| Category | Description | Pages |
|----------|-------------|-------|
| **Product** | Platform overview and methodology | 2 |
| **Strategy** | Brand messaging, positioning, personas | 4 |
| **Market Intelligence** | Competitive analysis | 1 |
| **Sales & Fundraising** | Pitch deck, investor outreach | 2 |
| **Marketing Content** | Video scripts, press releases, social calendar | 3 |
| **Resources** | Technical specs, validation timeline | 2 |

**Total: 14 documentation pages**

## 🎨 Design System

### Theme: "Ascended Scholar"

The design uses a glassmorphism aesthetic inspired by iOS26, blending fantasy RPG elements with health-tech sophistication.

#### Color Tokens

```css
/* Dark Theme (Default) */
--color-parchment: #0a0a0f      /* Background */
--color-rune: #e8e4d9            /* Primary text */
--color-chronicle: #a09886       /* Secondary text */
--color-accent-xp: #c9a227       /* Gold accents */
--color-accent-sage: #7d9e7a     /* Green accents */
--color-accent-mystic: #8b7ec8   /* Purple accents */
```

#### Typography

- **Headings:** Cinzel (display serif)
- **Body:** Inter (system sans-serif)

### CSS Classes

```html
<!-- Glass card effect -->
<div class="glass-card p-lg">...</div>

<!-- Buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-ghost">Ghost</button>

<!-- Layout utilities -->
<div class="container">...</div>
<div class="grid grid-cols-2 gap-lg">...</div>
```

## ✍️ Content Guidelines

### Frontmatter Schema

All documentation pages require frontmatter:

```yaml
---
title: "Page Title"
description: "Brief description for SEO and previews"
category: "product|strategy|market-intelligence|sales-fundraising|marketing-content|resources"
order: 1
icon: "scroll"
tags: ["tag1", "tag2"]
lastUpdated: "2026-01-20"
relatedPages: ["page-slug-1", "page-slug-2"]
---
```

### Writing Style

- **Voice:** Adventurous, scientific-but-accessible, confident
- **Max words:** ~1,500 per page
- **Formatting:** Use headers, tables, and code blocks generously
- **Cross-linking:** Reference related pages with `relatedPages` frontmatter

### Vocabulary

| Preferred | Avoid |
|-----------|-------|
| Level up, unlock, earn | Game, play, toy |
| Adventure, quest, chronicle | Mindfulness, wellness journey |
| Pattern recognition, methodology | Leverage, synergize |
| Fellow adventurers | Users, customers |

## 🛠 Development

### Adding New Pages

1. Create a markdown file in the appropriate `src/content/docs/` subdirectory
2. Add required frontmatter (see schema above)
3. Update `src/utils/navigation.ts` to include the new page in the sidebar

### Modifying Styles

Global styles are in `src/styles/`:
- `global.css` - CSS variables and base styles
- `glassmorphism.css` - Glass effect utilities
- `typography.css` - Font families and sizes
- `components.css` - Button, card, and layout classes

### Component Development

Components are in `src/components/`. The main ones:

- `Navigation.astro` - Sidebar with collapsible categories
- `TableOfContents.astro` - Auto-generated from page headings
- `Breadcrumb.astro` - Path-based breadcrumb navigation
- `ThemeToggle.astro` - Dark/light mode with localStorage persistence

## 📦 Build & Deployment

### Production Build

```bash
bun run build
```

Output: `dist/` directory with static HTML, CSS, and assets.

### Deployment Options

- **Vercel**: Connect repo, auto-deploys on push
- **Netlify**: Connect repo, configure build command `bun run build`
- **Static hosting**: Upload `dist/` to any static host

### Environment Variables

None required for basic deployment.

## 📝 License

Proprietary - SandBoxLife © 2026

---

**May your chronicles be legendary.** ✨