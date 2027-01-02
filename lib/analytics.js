// Analytics helpers, kept free of React and browser globals at module scope so
// the decision logic can be unit-tested without a DOM.

export const CALENDLY_HOST = 'calendly.com';

// Only production hostnames may load GA4, preventing localhost and preview QA
// sessions from polluting analytics.
export const PRODUCTION_HOSTS = ['reddireach.com', 'www.reddireach.com'];

// Route prefixes that must never load analytics. /studio is the embedded Sanity
// Studio: authenticated internal usage, not site traffic.
export const EXCLUDED_PREFIXES = ['/studio'];

/**
 * Should analytics load on this hostname?
 *
 * @param {string} hostname e.g. 'www.reddireach.com' or 'localhost'.
 * @returns {boolean}
 */
export function shouldTrackHost(hostname) {
  if (typeof hostname !== 'string' || hostname === '') return false;
  return PRODUCTION_HOSTS.includes(hostname.toLowerCase());
}

/**
 * Should analytics load for this pathname?
 *
 * @param {string} pathname Site-relative path, e.g. '/blog/foo'.
 * @returns {boolean} false for excluded routes and unusable input.
 */
export function shouldTrackPath(pathname) {
  if (typeof pathname !== 'string' || pathname === '') return false;
  return !EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + '/'),
  );
}

/**
 * Is this href a Calendly booking link?
 *
 * @param {string} href Absolute or relative URL.
 * @returns {boolean}
 */
export function isCalendlyHref(href) {
  if (typeof href !== 'string' || href === '') return false;
  let url;
  try {
    url = new URL(href, 'https://www.reddireach.com');
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  const host = url.hostname.toLowerCase();
  return host === CALENDLY_HOST || host.endsWith('.' + CALENDLY_HOST);
}

/**
 * Send a GA4 event if the tag is present.
 *
 * @param {string} name GA4 event name.
 * @param {object} [params] Event parameters.
 * @returns {boolean} true if handed to gtag.
 */
export function trackEvent(name, params) {
  if (typeof name !== 'string' || name === '') return false;
  if (typeof window === 'undefined') return false;
  if (typeof window.gtag !== 'function') return false;
  window.gtag('event', name, params || {});
  return true;
}
