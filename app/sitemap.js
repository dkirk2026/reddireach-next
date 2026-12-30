import { sanityFetch } from '@/lib/sanity';
import { publishedPostFilter } from '@/data/blog-migration.mjs';
import { authors } from '@/data/authors';
import { authorPath } from '@/lib/authors';
import weavePages from '@/weave/pages.json';
import { sitemapEntries } from '@/lib/sitemap';

const SITE = 'https://www.reddireach.com';

// Regenerated hourly (and on-demand when the blog revalidates). Automatically
// includes every static page plus all Sanity blog posts.
export const revalidate = 3600;

export default async function sitemap() {
  let posts = [];
  try {
    posts = (await sanityFetch(
      `*[${publishedPostFilter}]{ "slug": slug.current, "updated": coalesce(contentUpdatedAt, _updatedAt) }`
    )) || [];
  } catch (e) {
    // If Sanity is unreachable at build, ship the fixed pages only.
  }
  return sitemapEntries({ site: SITE, pages: weavePages, authorPaths: authors.map(authorPath), posts });
}
