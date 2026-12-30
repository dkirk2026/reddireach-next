// The new site's fixed pages (30 Dec 2026): home, the services, pricing, about, the case studies, the GEO checklist,
// the legal pages and the shadowban checker. They are built in the reddireach-looks folder (the "Weave" design) and
// copied here by its tools/export-live.mjs: each page is a file in public/weave/pages, listed in weave/pages.json.
// .mjs because next.config.mjs reads it when Node loads the config.

// Each page at its own address. next.config.mjs serves these before the app's own routes (beforeFiles).
export function weaveRewrites(pages) {
  return pages.map((page) => ({ source: page.path, destination: `/weave/pages/${page.file}` }));
}
