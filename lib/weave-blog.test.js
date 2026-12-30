import { describe, it, expect } from 'vitest';
import { LIST_QUERY, POST_QUERY, authorResponse, blogList, blogResponse, postResponse } from './weave-blog.js';
import { publishedPostFilter } from '../data/blog-migration.mjs';
import * as live from '../weave/lib/live.mjs';

// The blog in Weave's look (30 Dec 2026): the posts come from Sanity as Danny publishes them, and Weave's own code
// (weave/lib/live.mjs) lays them out. A fake content store stands in for Sanity.
const LISTED = [
  { title: 'Can ChatGPT Watch YouTube Videos? What a Citation Proves', slug: 'can-chatgpt-watch-youtube-videos', excerpt: 'ChatGPT links to your YouTube demo.',
    publishedAt: '2026-12-27T14:00:00.000Z', contentUpdatedAt: null, img: 'https://cdn.sanity.io/images/vj3ex5iz/production/a-2400x1350.webp',
    author: 'Danny Kirk', cats: ['AI Search Optimization'], text: 'What a citation proves\n\nword word word' },
  { title: 'Reddit Marketing Strategy', slug: 'reddit-marketing-strategy', excerpt: 'Plan your Reddit work.', publishedAt: '2026-11-01T14:00:00.000Z',
    contentUpdatedAt: null, img: 'https://cdn.sanity.io/images/vj3ex5iz/production/b-2400x1350.webp', author: 'Danny Kirk', cats: ['Reddit Marketing'], text: 'Plan it' },
];
const BODY = [{ _type: 'block', _key: 'a', style: 'normal', markDefs: [], children: [{ _type: 'span', text: 'word word word', marks: [] }] }];
function store(post = null) {
  const asked = [];
  const fetch = async (query, params) => {
    asked.push([query, params]);
    if (query === LIST_QUERY) return LISTED;
    return post && params.slug === post.slug ? { ...post, body: BODY } : null;
  };
  return { fetch, asked };
}

describe('the blog in Weave\'s look', () => {
  it('lists the published posts only, newest first, with each post\'s plain text and not its body', () => {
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

  it('serves the blog as a page', async () => {
    const response = await blogResponse({ fetch: store().fetch, live });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('text/html; charset=utf-8');
    expect(await response.text()).toContain('href="/blog/can-chatgpt-watch-youtube-videos"');
  });

  it('serves a published post, and a real 404 for one that is not', async () => {
    const found = await postResponse('can-chatgpt-watch-youtube-videos', { fetch: store(LISTED[0]).fetch, live });
    expect(found.status).toBe(200);
    expect(await found.text()).toContain('<h1>Can ChatGPT Watch YouTube Videos? What a Citation Proves</h1>');
    const missing = await postResponse('no-such-post', { fetch: store().fetch, live });
    expect(missing.status).toBe(404);
    expect(await missing.text()).toContain('<meta name="robots" content="noindex">');
  });

  it('serves a founder\'s page with their posts, and a 404 for a name that is not one', async () => {
    const danny = await authorResponse('danny-kirk', { fetch: store().fetch, live });
    expect(danny.status).toBe(200);
    expect(await danny.text()).toContain('href="/blog/can-chatgpt-watch-youtube-videos"');
    expect((await authorResponse('nobody', { fetch: store().fetch, live })).status).toBe(404);
  });
});
