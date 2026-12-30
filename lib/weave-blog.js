// The blog in the new site's design (30 Dec 2026): what the blog, a post and a founder's page ask Sanity for, and the
// page each request gets. Weave's own code (weave/lib/live.mjs, copied from the reddireach-looks folder) lays them out,
// so a post Danny publishes in the Studio appears in the new design with no rebuild.
import { sanityFetch } from './sanity';
import { publishedPostFilter } from '../data/blog-migration.mjs';

// Every published post, newest first: what its card shows, and its plain text for the reading time. Not the bodies:
// all of them together would pass the 2 MB a cached fetch may hold.
export const LIST_QUERY = `*[${publishedPostFilter}] | order(coalesce(publishedAt, _createdAt) desc){
  title, "slug": slug.current, excerpt, "publishedAt": coalesce(publishedAt, _createdAt), contentUpdatedAt,
  "img": mainImage.asset->url, "author": author->name, "cats": categories[]->title, "text": pt::text(body)
}`;

// One post with its body, and the search title and description an editor set (lib/seo.js reads the same fields).
export const POST_QUERY = `*[${publishedPostFilter} && slug.current == $slug][0]{
  title, seoTitle, metaDescription, "slug": slug.current, excerpt, "publishedAt": coalesce(publishedAt, _createdAt), contentUpdatedAt,
  "img": mainImage.asset->url, "author": author->name, "cats": categories[]->title,
  body[]{ ..., _type == "image" => { "url": asset->url, "alt": alt } }
}`;

export async function blogList(fetch = sanityFetch) {
  return (await fetch(LIST_QUERY)) || [];
}

export function blogPost(slug, fetch = sanityFetch) {
  return fetch(POST_QUERY, { slug });
}

function htmlResponse(html, status = 200) {
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

// Each takes the content store (fetch) and Weave's renderer (live), so tests can pass stand-ins for both.
export async function blogResponse({ fetch = sanityFetch, live }) {
  return htmlResponse(live.blogHtml(await blogList(fetch)));
}

// An unknown slug is a real 404, never a 200 page that says "not found", so it does not stay indexed.
export async function postResponse(slug, { fetch = sanityFetch, live }) {
  const [post, list] = await Promise.all([blogPost(slug, fetch), blogList(fetch)]);
  return post ? htmlResponse(live.postHtml(post, list)) : htmlResponse(live.notFoundHtml(), 404);
}

export async function authorResponse(slug, { fetch = sanityFetch, live }) {
  const html = live.authorHtml(slug, await blogList(fetch));
  return html ? htmlResponse(html) : htmlResponse(live.notFoundHtml(), 404);
}
