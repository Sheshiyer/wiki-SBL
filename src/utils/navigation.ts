// Navigation structure for SandBoxLife Wiki

export interface NavItem {
  label: string;
  icon?: string; // Lucide icon name
  slug: string;
  children?: NavItem[];
  badge?: string;
}

export const navigation: NavItem[] = [
  {
    label: "Product",
    icon: "book",
    slug: "/docs/product",
    children: [
      { label: "Overview", slug: "/docs/product/overview", badge: "Start here" },
      { label: "Methodology", slug: "/docs/product/methodology", badge: "25 years" },
    ]
  },
  {
    label: "Strategy",
    icon: "target",
    slug: "/docs/strategy",
    children: [
      { label: "Voice & Tone", slug: "/docs/strategy/brand-messaging/voice-and-tone" },
      { label: "Product Positioning", slug: "/docs/strategy/brand-messaging/product-positioning" },
      { label: "Messaging Framework", slug: "/docs/strategy/brand-messaging/messaging-framework" },
      { label: "Persona Dossier", slug: "/docs/strategy/personas/overview" },
    ]
  },
  {
    label: "Market Intelligence",
    icon: "flask",
    slug: "/docs/market-intelligence",
    children: [
      { label: "Competitive Analysis", slug: "/docs/market-intelligence/competitive-analysis" },
    ]
  },
  {
    label: "Sales & Fundraising",
    icon: "briefcase",
    slug: "/docs/sales-fundraising",
    children: [
      { label: "Pitch Deck Outline", slug: "/docs/sales-fundraising/pitch-deck-outline" },
      { label: "Investor Outreach", slug: "/docs/sales-fundraising/investor-outreach" },
    ]
  },
  {
    label: "Marketing & Content",
    icon: "megaphone",
    slug: "/docs/marketing-content",
    children: [
      { label: "Campaign Video Scripts", slug: "/docs/marketing-content/campaign-video-scripts" },
      { label: "Press Releases", slug: "/docs/marketing-content/press-releases" },
      { label: "Social Calendar", slug: "/docs/marketing-content/social-calendar" },
    ]
  },
  {
    label: "Resources",
    icon: "library",
    slug: "/docs/resources",
    children: [
      { label: "Technical Specs", slug: "/docs/resources/technical-specs" },
      { label: "Validation Timeline", slug: "/docs/resources/validation-timeline" },
    ]
  },
];

// Helper function to find navigation item by slug
export function findNavItem(slug: string, items: NavItem[] = navigation): NavItem | null {
  for (const item of items) {
    if (item.slug === slug) {
      return item;
    }
    if (item.children) {
      const found = findNavItem(slug, item.children);
      if (found) return found;
    }
  }
  return null;
}

// Helper function to check if current path is within a nav item
export function isActiveSection(itemSlug: string, currentPath: string): boolean {
  return currentPath.startsWith(itemSlug);
}

// Helper function to get breadcrumbs for a slug
export function getBreadcrumbs(slug: string): NavItem[] {
  const breadcrumbs: NavItem[] = [];

  function traverse(items: NavItem[], path: NavItem[] = []): boolean {
    for (const item of items) {
      const currentPath = [...path, item];
      if (item.slug === slug) {
        breadcrumbs.push(...currentPath);
        return true;
      }
      if (item.children) {
        if (traverse(item.children, currentPath)) {
          return true;
        }
      }
    }
    return false;
  }

  traverse(navigation);
  return breadcrumbs;
}
