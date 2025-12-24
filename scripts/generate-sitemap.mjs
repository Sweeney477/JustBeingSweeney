import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectId = process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || 'qkvzxloa';
const dataset = process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || 'production';
const apiVersion = process.env.VITE_SANITY_API_VERSION || process.env.SANITY_API_VERSION || '2024-03-17';
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '');

if (!siteUrl) {
  console.warn('[sitemap] Missing SITE_URL (or VITE_SITE_URL). Using placeholder http://localhost:3000');
}
const base = siteUrl || 'http://localhost:3000';

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function urlEntry(loc, lastmod) {
  return [
    '  <url>',
    `    <loc>${esc(loc)}</loc>`,
    lastmod ? `    <lastmod>${esc(lastmod)}</lastmod>` : null,
    '  </url>',
  ].filter(Boolean).join('\n');
}

let projectSlugs = [];
let vibeSlugs = [];
let photoSlugs = [];

try {
  [projectSlugs, vibeSlugs, photoSlugs] = await Promise.all([
    client.fetch(`*[_type == "project" && defined(slug.current)]{ "slug": slug.current, "lastmod": coalesce(publishedAt, _updatedAt) }`),
    client.fetch(`*[_type == "codingProject" && defined(slug.current)]{ "slug": slug.current, "lastmod": coalesce(publishedAt, _updatedAt) }`),
    client.fetch(`*[_type == "photo" && defined(slug.current)]{ "slug": slug.current, "lastmod": coalesce(publishedAt, _updatedAt) }`),
  ]);
} catch (err) {
  console.warn('[sitemap] Sanity fetch failed; writing sitemap with only static routes.', err?.message || err);
}

const urls = [];

// Static routes
urls.push(urlEntry(`${base}/`, new Date().toISOString()));
urls.push(urlEntry(`${base}/projects`, new Date().toISOString()));
urls.push(urlEntry(`${base}/vibe`, new Date().toISOString()));
urls.push(urlEntry(`${base}/photos`, new Date().toISOString()));

// Dynamic routes
for (const p of projectSlugs) urls.push(urlEntry(`${base}/projects/${p.slug}`, p.lastmod));
for (const p of vibeSlugs) urls.push(urlEntry(`${base}/vibe/${p.slug}`, p.lastmod));
for (const p of photoSlugs) urls.push(urlEntry(`${base}/photos/${p.slug}`, p.lastmod));

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${urls.join('\n')}\n` +
  `</urlset>\n`;

const outPath = path.resolve(__dirname, '..', 'public', 'sitemap.xml');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, xml, 'utf-8');
console.log(`[sitemap] wrote ${outPath} (${urls.length} urls)`);


