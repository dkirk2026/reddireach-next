import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { sitemapEntries } from './sitemap.js';

// 30 Dec 2026, the SEO check after the new site went live: every fixed page said "modified now" at each regeneration, which
// Google ignores. Each page now carries the date its words last changed (weave/pages.json, written by the export).
const SITE = 'https://www.reddireach.com';
const pages = [{ path: '/', file: 'home.html', updated: '2026-12-20' }, { path: '/pricing', file: 'pricing.html', updated: '2026-12-30' }];
const posts = [{ slug: 'reddit-seo', updated: '2026-12-28T10:00:00Z' }, { slug: 'reddit-ads-cost', updated: '2026-12-29T09:30:00Z' }];

describe('sitemapEntries', () => {
  const entries = sitemapEntries({ site: SITE, pages, authorPaths: ['/authors/danny-kirk'], posts });
  const at = (url) => entries.find((e) => e.url === url);

  it('lists the fixed pages, the blog, the founders and every post, in that order', () => {
    expect(entries.map((e) => e.url)).toEqual([SITE, `${SITE}/pricing`, `${SITE}/blog`, `${SITE}/authors/danny-kirk`, `${SITE}/blog/reddit-seo`, `${SITE}/blog/reddit-ads-cost`]);
  });

  it('dates each fixed page by when its words last changed, never by when the sitemap was drawn', () => {
    expect(at(SITE).lastModified).toEqual(new Date('2026-12-20'));
    expect(at(`${SITE}/pricing`).lastModified).toEqual(new Date('2026-12-30'));
  });

  it('dates the blog by its newest post and each post by its own update', () => {
    expect(at(`${SITE}/blog`).lastModified).toEqual(new Date('2026-12-29T09:30:00Z'));
    expect(at(`${SITE}/blog/reddit-seo`).lastModified).toEqual(new Date('2026-12-28T10:00:00Z'));
  });

  it('gives no date where none is known, rather than today', () => {
    expect(at(`${SITE}/authors/danny-kirk`).lastModified).toBeUndefined();
    const bare = sitemapEntries({ site: SITE, pages: [{ path: '/about', file: 'about.html' }], authorPaths: [], posts: [] });
    expect(bare.find((e) => e.url === `${SITE}/about`).lastModified).toBeUndefined();
    expect(bare.find((e) => e.url === `${SITE}/blog`).lastModified).toBeUndefined();
  });
});

// robots.txt: a crawler obeys only the group that names it (RFC 9309, section 2.2.1), so a named group with "Allow: /" alone
// let Googlebot, Bingbot and the AI crawlers into the Studio and the API the * group keeps out.
describe('robots.txt', () => {
  const text = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');
  const groups = text.split(/\n\s*\n/).map((block) => block.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))).filter((lines) => lines.some((l) => /^user-agent:/i.test(l)));

  it('keeps every crawler, named or not, out of the Studio and the API', () => {
    expect(groups.length).toBeGreaterThan(1);
    for (const lines of groups) {
      expect(lines, lines[0]).toContain('Disallow: /studio/');
      expect(lines, lines[0]).toContain('Disallow: /api/');
    }
  });

  it('still lets every crawler read the site and names the sitemap', () => {
    for (const lines of groups) expect(lines, lines[0]).toContain('Allow: /');
    expect(text).toMatch(/^Sitemap: https:\/\/www\.reddireach\.com\/sitemap\.xml$/m);
  });
});
