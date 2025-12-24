import { useEffect } from 'react';

type SeoType = 'website' | 'article';

type JsonLd = Record<string, any>;

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function setJsonLd(id: string, json: JsonLd | JsonLd[]) {
  const existing = document.getElementById(id);
  const el = existing || document.createElement('script');
  el.setAttribute('type', 'application/ld+json');
  el.setAttribute('id', id);
  el.textContent = JSON.stringify(json);
  if (!existing) document.head.appendChild(el);
}

export default function Seo({
  title,
  description,
  canonicalPath,
  imageUrl,
  type = 'website',
  jsonLd,
}: {
  title: string;
  description: string;
  canonicalPath: string;
  imageUrl?: string;
  type?: SeoType;
  jsonLd?: JsonLd | JsonLd[];
}) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = new URL(canonicalPath, origin).toString();

    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

    // OpenGraph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    if (imageUrl) upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });

    // Twitter
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: imageUrl ? 'summary_large_image' : 'summary' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    if (imageUrl) upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });

    // Optional JSON-LD
    if (jsonLd) setJsonLd('seo-jsonld', jsonLd);
  }, [title, description, canonicalPath, imageUrl, type, jsonLd]);

  return null;
}


