import { describe, it, expect } from 'vitest';
import { LIST_QUERY, POST_QUERY, authorResponse, blogList, blogResponse, postResponse } from './weave-blog.js';
import { publishedPostFilter } from '../data/blog-migration.mjs';
import * as live from '../weave/lib/live.mjs';

const LISTED = [
  { title: 'Can ChatGPT Watch YouTube Videos? What a Citation Proves', slug: 'can-chatgpt-watch-youtube-videos', excerpt: 'ChatGPT links to your YouTube demo.',
    publishedAt: '2026-12-27T14:00:00.000Z', contentUpdatedAt: null, img: 'https://cdn.sanity.io/images/vj3ex5iz/production/a-2400x1350.webp',
    author: 'Danny Kirk', cats: ['AI Search Optimization'], text: 'What a citation proves\n\nword word word' },
  { title: 'Nicely Network Alternatives: Nicely Network vs ReddiReach on Pricing, Process, and Results',
    seoTitle: 'Nicely Network Alternatives: Nicely Network vs ReddiReach on Pricing, Process, and Results',
    slug: 'nicely-network-vs-reddireach', excerpt: 'Compare pricing and deliverables.',
    publishedAt: '2026-11-15T14:00:00.000Z', contentUpdatedAt: null, img: 'https://cdn.sanity.io/images/vj3ex5iz/production/b-2400x1350.webp',
    author: 'Danny Kirk', cats: ['Reddit Marketing', 'AI Search Optimization', 'Agency Comparisons'], text: 'Compare pricing' },
  { title: 'Reddit Ads Cost: What You Pay For and What Sets the Price', slug: 'reddit-ads-cost', excerpt: 'Budget and CPM guide.',
    publishedAt: '2026-11-01T14:00:00.000Z', contentUpdatedAt: null, img: 'https://cdn.sanity.io/images/vj3ex5iz/production/c-2400x1350.webp',
    author: 'Danny Kirk', cats: ['Paid Social'], text: 'Ads budget guide' },
];
const BODY = [
  { _type: 'block', _key: 'a', style: 'h2', markDefs: [], children: [{ _type: 'span', text: 'First section', marks: [] }] },
  { _type: 'block', _key: 'b', style: 'normal', markDefs: [], children: [{ _type: 'span', text: 'Intro paragraph with context.', marks: [] }] },
  { _type: 'block', _key: 'c', style: 'h2', markDefs: [], children: [{ _type: 'span', text: 'Second section', marks: [] }] },
  { _type: 'block', _key: 'd', style: 'normal', markDefs: [], children: [{ _type: 'span', text: 'Details paragraph here.', marks: [] }] },
];
function store(post = null) {
  const asked = [];
  const fetch = async (query, params) => {
    asked.push([query, params]);
    if (query === LIST_QUERY) return LISTED;
    return post && params.slug === post.slug ? { ...post, body: BODY } : null;
  };
  return { fetch, asked };
}

describe("the blog in Weave's look", () => {
  it("lists the published posts only, newest first, with each post's plain text and not its body", () => {
    expect(LIST_QUERY).toContain(publishedPostFilter);
    expect(LIST_QUERY).toContain('order(coalesce(publishedAt, _createdAt) desc)');
    expect(LIST_QUERY).toContain('"text": pt::text(body)');
    expect(LIST_QUERY).not.toMatch(/body\[\]/);
  });

  it('asks for one post by its slug, with its body and the search title and description an editor set', () => {
    expect(POST_QUERY).toContain(publishedPostFilter);
    expect(POST_QUERY).toContain('slug.current == $slug');
    for (const field of ['seoTitle', 'metaDescription', 'body[]']) expect(POST_QUERY).toContain(field);
  });

  it('reads an empty list when the content store has none', async () => {
    expect(await blogList(async () => null)).toEqual([]);
  });

  it('serves the blog hub with free audit CTA, hostname-guarded GA4, and zero em dashes', async () => {
    const response = await blogResponse({ fetch: store().fetch, live });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('text/html; charset=utf-8');
    const html = await response.text();
    expect(html).toContain('href="/blog/can-chatgpt-watch-youtube-videos"');
    expect(html).toContain('href="/free-audit"');
    expect(html).toContain("h!=='reddireach.com'&&h!=='www.reddireach.com'");
    expect(html).not.toContain('\u2014');
  });

  it('renders sticky TOC-rail CTA, cluster-matched mid-article proof callout, and clamped SEO title on posts', async () => {
    const found = await postResponse('nicely-network-vs-reddireach', { fetch: store(LISTED[1]).fetch, live });
    expect(found.status).toBe(200);
    const html = await found.text();
    expect(html).toContain('<title>Nicely Network vs ReddiReach: Pricing &amp; Results (2027)</title>');
    expect(html).toContain('data-post-rail-cta');
    expect(html).toContain('data-article-callout="reddit"');
    expect(html).toContain('href="/case-studies/confluence-retreats"');
    expect(html).toContain('href="/pricing"');
    expect(html).toContain('href="/free-audit"');
    expect(html).toContain('Compare ReddiReach against your shortlist in 15 minutes');
    expect(html).not.toContain('\u2014');

    const adsPost = await postResponse('reddit-ads-cost', { fetch: store(LISTED[2]).fetch, live });
    const adsHtml = await adsPost.text();
    expect(adsHtml).toContain('data-article-callout="ads"');
    expect(adsHtml).toContain('href="/services/advertising"');

    const ytPost = await postResponse('can-chatgpt-watch-youtube-videos', { fetch: store(LISTED[0]).fetch, live });
    const ytHtml = await ytPost.text();
    expect(ytHtml).toContain('<h1>Can ChatGPT Watch YouTube Videos? What a Citation Proves</h1>');
    expect(ytHtml).toContain('data-article-callout="youtube"');
    expect(ytHtml).toContain('href="/services/youtube"');

    const missing = await postResponse('no-such-post', { fetch: store().fetch, live });
    expect(missing.status).toBe(404);
    expect(await missing.text()).toContain('<meta name="robots" content="noindex">');
  });

  it('strips retracted Reddit Partner claims via BLOG_EDITS at render time', async () => {
    const adsAgencyPost = {
      title: 'Reddit Ads Agency: 6 Best Agencies for Paid Reddit Campaigns',
      slug: 'best-reddit-ads-agencies',
      excerpt: 'Inflow and ReddiReach each say they are official Reddit partners.',
      publishedAt: '2026-12-01T14:00:00.000Z',
      contentUpdatedAt: null,
      img: 'https://cdn.sanity.io/images/vj3ex5iz/production/d-2400x1350.webp',
      author: 'Danny Kirk',
      cats: ['Paid Social'],
    };
    const res = await postResponse('best-reddit-ads-agencies', { fetch: store(adsAgencyPost).fetch, live });
    const html = await res.text();
    expect(html).toContain('Inflow says it is an official Reddit partner.');
    expect(html).not.toContain('ReddiReach each say they are official Reddit partners');
    expect(html).toContain('<title>Best Reddit Ads Agencies: 6 Paid Reddit Teams Compared</title>');
  });

  it("serves a founder's page with verified client results and their posts, and a 404 for unknown slug", async () => {
    const danny = await authorResponse('danny-kirk', { fetch: store().fetch, live });
    expect(danny.status).toBe(200);
    const html = await danny.text();
    expect(html).toContain('href="/blog/can-chatgpt-watch-youtube-videos"');
    expect(html).toContain('href="/case-studies/confluence-retreats"');
    expect(html).not.toContain('\u2014');
    expect((await authorResponse('nobody', { fetch: store().fetch, live })).status).toBe(404);
  });
});
