// The sitemap's entries (app/sitemap.js), kept apart from the Sanity fetch so lib/sitemap.test.js can check them.
// Each date is when that page last changed, or none: Google ignores lastmod values that are always "now".
const at = (value) => (value ? new Date(value) : undefined);

export function sitemapEntries({ site, pages, authorPaths, posts }) {
  const newest = posts.map((p) => p.updated).filter(Boolean).sort().at(-1);
  return [
    // the new site's fixed pages, dated by the export when their words change (weave/pages.json)
    ...pages.map((page) => ({ url: site + (page.path === '/' ? '' : page.path), lastModified: at(page.updated) })),
    { url: `${site}/blog`, lastModified: at(newest) },
    // a founder's page draws on more than its posts, so it carries no date rather than a wrong one
    ...authorPaths.map((path) => ({ url: site + path, lastModified: undefined })),
    ...posts.map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: at(p.updated) })),
  ];
}
