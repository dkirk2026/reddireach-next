import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { weaveRewrites } from './weave-pages.mjs';
import { redirects } from './redirects.mjs';

// The new site's fixed pages (30 Dec 2026), copied from the reddireach-looks folder by its tools/export-live.mjs.
const pages = JSON.parse(readFileSync(new URL('../weave/pages.json', import.meta.url), 'utf8'));
const inRepo = (path) => existsSync(new URL(`../${path}`, import.meta.url));

describe('Weave pages', () => {
  it('serve the new site at every address the old one used, and the new services and case studies', () => {
    const paths = pages.map((p) => p.path);
    for (const path of ['/', '/about', '/pricing', '/checklist', '/services/reddit', '/services/advertising', '/services/geo', '/services/seo',
      '/services/link-building', '/privacy', '/terms', '/cookies', '/tools/reddit-shadowban-checker', '/services/youtube',
      '/case-studies/confluence-retreats', '/case-studies/knew-health']) {
      expect(paths).toContain(path);
    }
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('have a file for every page', () => {
    for (const page of pages) expect(inRepo(`public/weave/pages/${page.file}`), page.file).toBe(true);
  });

  it('are each served at their address, from their file', () => {
    expect(weaveRewrites(pages)).toEqual(pages.map((p) => ({ source: p.path, destination: `/weave/pages/${p.file}` })));
  });

  it('are never hidden by a redirect, which Next.js applies before a rewrite', () => {
    const sources = new Set(redirects.map((r) => r.source));
    for (const page of pages) expect(sources.has(page.path), page.path).toBe(false);
  });

  it('leave no page of the old site at their address, so each address has one source', () => {
    for (const page of pages) {
      const route = page.path === '/' ? 'app/page.jsx' : `app${page.path}/page.jsx`;
      expect(inRepo(route), route).toBe(false);
    }
  });
});
