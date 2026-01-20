import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const baseUrl = site?.href || (typeof import.meta.env.PUBLIC_SITE_URL !== 'undefined' 
    ? import.meta.env.PUBLIC_SITE_URL 
    : 'https://wiki.sandboxlife.com');
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  ${docs.map(doc => `
  <url>
    <loc>${baseUrl}/docs/${doc.slug}</loc>
    <lastmod>${doc.data.lastUpdated || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
