import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import { pageMeta } from '../utils/pageMeta';
import { allRoutes, DEFAULT_LANG, LANGS, pathFor, resolveRoute } from '../utils/routes';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The public address, once it is set in the hosting settings. */
const siteUrl = () => (process.env.SITE_URL || '').trim().replace(/\/+$/, '');

/** Draws a page on the server, so it is readable by Google, Facebook and Zalo and shows up fast. */
export function renderPage(template: string, pathname: string): { status: number; html: string } {
  const route = resolveRoute(pathname);
  const missing = route.kind === 'not-found';
  const meta = pageMeta(route);
  const site = siteUrl();
  const locale = LANGS.find((l) => l.code === route.lang)?.locale || 'vi_VN';
  const url = (lang: typeof route.lang) => site + pathFor({ ...route, lang });

  const head = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    missing || !site ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Việt Well" />',
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  if (site) head.push(`<meta property="og:image" content="${esc(site + meta.image)}" />`);
  if (site && !missing) {
    head.push(
      `<link rel="canonical" href="${esc(url(route.lang))}" />`,
      `<meta property="og:url" content="${esc(url(route.lang))}" />`,
      ...LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${esc(url(l.code))}" />`),
      `<link rel="alternate" hreflang="x-default" href="${esc(url(DEFAULT_LANG))}" />`,
    );
  }

  const body = renderToString(<React.StrictMode><App initialPath={pathname} /></React.StrictMode>);
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${route.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    .replace('<!--page-head-->', () => head.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  return { status: missing ? 404 : 200, html };
}

export function renderSitemap(): string {
  const urls = allRoutes().map((r) => `  <url><loc>${esc(siteUrl() + pathFor(r))}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function renderRobots(): string {
  return siteUrl() ? `User-agent: *\nDisallow: /api/\n\nSitemap: ${siteUrl()}/sitemap.xml\n` : 'User-agent: *\nDisallow: /api/\n';
}
