import { useEffect } from 'react';
import { OG_IMAGE_URL, SITE_URL } from '../data/siteData';

interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'profile';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function normalizePath(path: string): string {
  const clean = path.split(/[?#]/, 1)[0] || '/';
  if (clean === '/') return '/';
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  return withLead.endsWith('/') ? withLead.slice(0, -1) : withLead;
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  ogType = 'website',
}: PageMeta) {
  useEffect(() => {
    const fullUrl = `${SITE_URL}${normalizePath(canonicalPath)}`;

    document.title = title;
    upsertCanonical(fullUrl);
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:image', OG_IMAGE_URL);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', OG_IMAGE_URL);
  }, [title, description, canonicalPath, ogType]);
}
