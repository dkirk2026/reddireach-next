import { createRequire } from 'module';
import { readFileSync } from 'fs';
import { redirects } from './data/redirects.mjs';
import { weaveRewrites } from './data/weave-pages.mjs';
const require = createRequire(import.meta.url);

// The new site's fixed pages, copied from the reddireach-looks folder (data/weave-pages.mjs).
const weavePages = JSON.parse(readFileSync(new URL('./weave/pages.json', import.meta.url), 'utf8'));

// Security response headers applied to every route.
//
// Deliberately NOT included: Content-Security-Policy. A CSP here needs careful
// whitelisting of Google Fonts, GTM/GA4, the Sanity image CDN and the favicon
// service, and should ship as Report-Only first. That is a separate effort.
//
// Note on HSTS: Vercel already sends `max-age=63072000` by default. Setting it
// explicitly here adds `includeSubDomains; preload`, which the default lacks.
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    // SAMEORIGIN rather than DENY: the embedded Sanity Studio at /studio frames
    // same-origin site routes for its Presentation tool.
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    // Only widely supported features are listed. Unknown/experimental feature
    // names produce console warnings in browsers that do not implement them.
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // A page's file is served at its own address (rewrites below); the file's own URL stays out of search.
        source: '/weave/pages/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async rewrites() {
    // beforeFiles: each Weave page is served before the app's own routes.
    return { beforeFiles: weaveRewrites(weavePages) };
  },
  async redirects() {
    return redirects;
  },
  webpack(config) {
    // Polyfill react/compiler-runtime for React 18 so Sanity Studio (which uses
    // React Compiler) builds without requiring React 19.
    config.resolve.alias['react/compiler-runtime'] = require.resolve('react-compiler-runtime');
    return config;
  },
};

export default nextConfig;
