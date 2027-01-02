import {BLOG} from './data.mjs'
import {LINKS} from './facts.mjs'
import {AUTHORS} from './reading-copy.mjs'

export const ROUTES = {
  home: 'weave.html', reddit: 'weave-reddit.html', ads: 'weave-reddit-ads.html', youtube: 'weave-youtube.html', geo: 'weave-ai-search.html',
  seo: 'weave-seo.html', links: 'weave-link-building.html', pricing: 'weave-pricing.html', about: 'weave-about.html', blog: 'weave-blog.html', checklist: 'weave-checklist.html',
  saas: 'weave-saas.html', reputation: 'weave-reputation.html', subreddits: 'weave-subreddits.html',
  cases: 'weave-case-studies.html',
  confluence: 'weave-case-confluence-retreats.html', knew: 'weave-case-knew-health.html', protoface: 'weave-case-protoface.html',
  freeAudit: 'weave-free-audit.html',
  privacy: 'weave-privacy.html', terms: 'weave-terms.html', cookies: 'weave-cookies.html', shadowban: 'weave-shadowban-checker.html', missing: 'weave-404.html'
}
const PATHS = {
  home: '/', reddit: '/services/reddit', ads: '/services/advertising', youtube: '/services/youtube', geo: '/services/geo',
  seo: '/services/seo', links: '/services/link-building', pricing: '/pricing', about: '/about', blog: '/blog', checklist: '/checklist',
  saas: '/industries/saas', reputation: '/services/reddit-reputation-management', subreddits: '/services/subreddit-management',
  cases: '/case-studies',
  confluence: '/case-studies/confluence-retreats', knew: '/case-studies/knew-health', protoface: '/case-studies/protoface',
  freeAudit: '/free-audit',
  privacy: '/privacy', terms: '/terms', cookies: '/cookies', shadowban: '/tools/reddit-shadowban-checker', missing: '/404'
}
export const livePath = file => {
  const key = Object.keys(ROUTES).find(k => ROUTES[k] === file)
  if (key) return PATHS[key]
  const [, kind, slug] = file.match(/^weave-(blog|author)-(.+)\.html$/) || []
  if (kind) return `/${kind === 'blog' ? 'blog' : 'authors'}/${slug}`
  throw new Error('No live address for ' + file)
}
export const ogName = path => (path === '/' ? 'home' : path.slice(1).replace(/\//g, '-')) + '.png'
export const ogImage = path => 'https://www.reddireach.com/og/' + ogName(path)
export const postFile = slug => `weave-blog-${slug}.html`
export const authorFile = slug => `weave-author-${slug}.html`

const LIVE = 'https://www.reddireach.com'
const POSTED = new Set(BLOG.posts.map(p => p.slug))
const AUTHORED = new Set(AUTHORS.map(a => a.slug))

export function local(href) {
  const full = href.startsWith('/') ? LIVE + href : href.replace('https://reddireach.com', LIVE)
  if (!full.startsWith(LIVE)) return href
  const path = full.slice(LIVE.length).replace(/\/$/, '').split(/[?#]/)[0]
  const key = Object.keys(ROUTES).find(k => LINKS[k] === LIVE + path)
  if (key) return ROUTES[key]
  const [, kind, slug] = path.split('/')
  if (kind === 'blog' && POSTED.has(slug)) return postFile(slug)
  if (kind === 'authors' && AUTHORED.has(slug)) return authorFile(slug)
  return full
}
