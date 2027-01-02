import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { weaveRewrites } from './weave-pages.mjs';
import { redirects } from './redirects.mjs';

const pages = JSON.parse(readFileSync(new URL('../weave/pages.json', import.meta.url), 'utf8'));
const inRepo = (path) => existsSync(new URL(`../${path}`, import.meta.url));
const readPage = (path) => {
  const entry = pages.find((p) => p.path === path);
  expect(entry, `missing pages.json entry for ${path}`).toBeDefined();
  return readFileSync(new URL(`../public/weave/pages/${entry.file}`, import.meta.url), 'utf8');
};
const readSchemaGraph = (html) => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  expect(match).not.toBeNull();
  return JSON.parse(match[1])['@graph'];
};

describe('Weave pages', () => {
  it('serve all core, service, case study hub, tool, legal and free audit routes', () => {
    const paths = pages.map((p) => p.path);
    for (const path of [
      '/', '/about', '/pricing', '/checklist', '/free-audit', '/case-studies',
      '/services/reddit', '/services/advertising', '/services/geo', '/services/seo',
      '/services/link-building', '/services/youtube', '/services/reddit-reputation-management',
      '/services/subreddit-management', '/industries/saas',
      '/case-studies/confluence-retreats', '/case-studies/knew-health', '/case-studies/protoface',
      '/privacy', '/terms', '/cookies', '/tools/reddit-shadowban-checker',
    ]) {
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

  it('contain zero em dashes across all static HTML pages and llms files', () => {
    for (const page of pages) {
      const html = readFileSync(new URL(`../public/weave/pages/${page.file}`, import.meta.url), 'utf8');
      expect(html, page.path).not.toContain('\u2014');
    }
    expect(readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8')).not.toContain('\u2014');
    expect(readFileSync(new URL('../public/llms-full.txt', import.meta.url), 'utf8')).not.toContain('\u2014');
  });

  it('guard GA4 strictly to production hostnames on every page', () => {
    for (const page of pages) {
      const html = readFileSync(new URL(`../public/weave/pages/${page.file}`, import.meta.url), 'utf8');
      expect(html, page.path).not.toMatch(/<script[^>]+googletagmanager\.com\/gtag\/js/);
      expect(html, page.path).toContain("h!=='reddireach.com'&&h!=='www.reddireach.com'");
    }
  });

  it('emit valid FAQPage JSON-LD on every page that renders an FAQ section', () => {
    let checked = 0;
    for (const page of pages) {
      const html = readFileSync(new URL(`../public/weave/pages/${page.file}`, import.meta.url), 'utf8');
      if (html.includes('class="part faq"')) {
        checked += 1;
        const graph = readSchemaGraph(html);
        const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
        expect(faqNode, page.path).toBeDefined();
        expect(faqNode.mainEntity.length, page.path).toBeGreaterThan(0);
      }
    }
    expect(checked).toBeGreaterThanOrEqual(14);
  });
});

describe('Homepage, navigation & positioning upgrades', () => {
  const home = readPage('/');

  it('reclaims Reddit & AI search specialist positioning and unhides Ads and SaaS in top nav', () => {
    expect(home).toContain('<title>Reddit Marketing & AI Search Agency for Brands</title>');
    expect(home).not.toMatch(/organic search agency/i);
    const navMatch = home.match(/<nav class="menu"[\s\S]*?<\/nav>/);
    expect(navMatch).not.toBeNull();
    expect(navMatch[0]).toContain('href="/services/advertising"');
    expect(navMatch[0]).toContain('href="/industries/saas"');
    expect(navMatch[0]).toContain('href="/case-studies"');
    expect(navMatch[0]).toContain('href="/free-audit"');
    expect(navMatch[0]).toContain('href="/tools/reddit-shadowban-checker"');
  });

  it('surfaces all 3 live verified case studies directly inside homepage <main> with approved logos only', () => {
    const mainMatch = home.match(/<main>[\s\S]*?<\/main>/);
    expect(mainMatch).not.toBeNull();
    const main = mainMatch[0];
    expect(main).toContain('href="/case-studies"');
    expect(main).toContain('href="/case-studies/confluence-retreats"');
    expect(main).toContain('href="/case-studies/knew-health"');
    expect(main).toContain('href="/case-studies/protoface"');
    expect(main).not.toContain('flexzo.svg');
    expect(home).not.toMatch(/<h2 class="(channel-title|help-title)"/);
  });
});

describe('Pricing, YouTube, interactive tools & legal compliance', () => {
  it('renders CTA buttons inside all 4 pricing cards and monthly UnitPriceSpecification schema', () => {
    const html = readPage('/pricing');
    for (const planId of ['reddit', 'youtube', 'search', 'custom']) {
      const cardMatch = html.match(new RegExp(`data-plan="${planId}"[\\s\\S]*?<\\/article>`));
      expect(cardMatch, planId).not.toBeNull();
      expect(cardMatch[0], planId).toContain('class="button');
    }
    expect(html).toContain('Optional YouTube scope');
    expect(html).not.toMatch(/organic search pricing/i);
    const graph = readSchemaGraph(html);
    const catalog = graph.find((node) => node['@type'] === 'OfferCatalog');
    expect(catalog).toBeDefined();
    expect(catalog.itemListElement.length).toBe(3);
    for (const offer of catalog.itemListElement) {
      expect(offer.priceSpecification?.['@type']).toBe('UnitPriceSpecification');
      expect(offer.priceSpecification?.unitText).toBe('MONTH');
    }
  });

  it('emits areaServed Worldwide on /services/youtube and uses en-US spelling', () => {
    const yt = readPage('/services/youtube');
    const graph = readSchemaGraph(yt);
    expect(graph[0]['@type']).toBe('Service');
    expect(graph[0].areaServed).toBe('Worldwide');
    expect(yt).not.toMatch(/recognise/i);
    expect(readPage('/services/link-building')).not.toMatch(/recognise/i);
  });

  it('wires /tools/reddit-shadowban-checker and /free-audit to live interactive APIs with WebApplication schema', () => {
    const sb = readPage('/tools/reddit-shadowban-checker');
    expect(sb).toContain('data-shadowban-form');
    expect(sb).toContain('/weave/tools.js');
    expect(sb).toContain('href="/services/reddit"');
    expect(sb).toContain('href="/pricing"');
    expect(readSchemaGraph(sb)[0]['@type']).toBe('WebApplication');

    const audit = readPage('/free-audit');
    expect(audit).toContain('data-audit-form');
    expect(audit).toContain('/weave/tools.js');
    expect(audit).toContain('calendly.com/kirkco/chat');
    expect(readSchemaGraph(audit)[0]['@type']).toBe('WebApplication');
  });

  it('keeps /cookies, /privacy, and /terms accurate and updated to January 2027', () => {
    const cookies = readPage('/cookies');
    expect(cookies).toContain('January 2027');
    expect(cookies).not.toContain('shown a cookie consent banner');
    expect(cookies).toContain('Google Analytics 4 to measure page visits and booking clicks');

    const privacy = readPage('/privacy');
    expect(privacy).toContain('January 2027');
    expect(privacy).not.toContain('Subscribe to our newsletter');
    expect(privacy).not.toContain('Fill out contact forms on our website');

    const terms = readPage('/terms');
    expect(terms).toContain('January 2027');
    expect(terms).toContain('YouTube marketing');
  });
});

describe('Results hub & case study landing pages', () => {
  it('serves the /case-studies hub page with all 3 clients and CollectionPage schema', () => {
    const hub = readPage('/case-studies');
    const graph = readSchemaGraph(hub);
    expect(graph[0]['@type']).toBe('CollectionPage');
    expect(hub).toContain('href="/case-studies/confluence-retreats"');
    expect(hub).toContain('href="/case-studies/knew-health"');
    expect(hub).toContain('href="/case-studies/protoface"');
    expect(hub).toContain('href="/pricing"');
    expect(hub).toContain('href="/free-audit"');
  });

  for (const slug of ['confluence-retreats', 'knew-health', 'protoface']) {
    it(`serves the ${slug} landing page with full footer, pricing link, 3-level breadcrumb, and no author/datePublished`, () => {
      const path = '/case-studies/' + slug;
      const html = readPage(path);
      const graph = readSchemaGraph(html);
      expect(graph[0]['@type']).toBe('WebPage');
      expect(graph[0].url).toBe('https://www.reddireach.com' + path);
      expect(graph[0]).not.toHaveProperty('datePublished');
      expect(graph[0]).not.toHaveProperty('author');
      const crumb = graph.find((node) => node['@type'] === 'BreadcrumbList');
      expect(crumb.itemListElement.map((item) => item.name)).toContain('Case Studies');
      expect(html).not.toMatch(/case-by|case-foot|name="robots" content="noindex"/);
      expect(html).toContain('class="foot on-lines"');
      expect(html).toContain('href="/pricing"');
      expect(html).toContain('href="/free-audit"');
      expect(html).toContain('href="#results"');
      expect(html).toContain('id="results"');
      expect(readPage('/')).toContain('href="' + path + '"');
    });
  }
});
