import {BLOG} from './data.mjs'
import {marked} from './marks.mjs'
import {local} from './routes.mjs'

export const {copied: COPIED, posts: RAW_POSTS} = BLOG

export const BLOG_EDITS = [
  {slug: 'best-reddit-ads-agencies', from: ' It describes itself as an official Reddit Partner, but I did not find independent confirmation of that status in Reddit’s public directory.', to: ''},
  {slug: 'best-reddit-ads-agencies', from: 'Inflow and ReddiReach each say they are official Reddit partners.', to: 'Inflow says it is an official Reddit partner.'},
  {slug: 'best-reddit-ads-agencies', from: 'Says it is an official Reddit Partner. Not independently confirmed in Reddit’s public directory', to: 'No partner claim on its service pages'}
]

export const TITLE_OVERRIDES = {
  'nicely-network-vs-reddireach': 'Nicely Network vs ReddiReach: Pricing & Results (2027)',
  'subreddit-signals-vs-reddireach-for-reddit-marketing': 'Subreddit Signals vs ReddiReach: Tool vs Agency (2027)',
  'best-reddit-marketing-tools-for-2025-2026-plus-the-exact-moments-to-hire-an-agency-instead': 'Best Reddit Marketing Tools & When to Hire an Agency',
  'reddit-pro-review': 'Reddit Pro Review: Free Business Tools Tested',
  'how-to-advertise-on-reddit': 'How to Advertise on Reddit: Step-by-Step Guide',
  'how-to-get-karma-on-reddit': 'How to Get Karma on Reddit Safely (Brand Guide)',
  'reddit-marketing-for-ecommerce': 'Reddit Marketing for Ecommerce: Threads, Reviews & Ads',
  'reddit-analytics-metrics-that-matter-for-saas-and-growth-teams': 'Reddit Analytics: Metrics & ROI for Growth Teams',
  'how-to-set-up-reddit-keyword-monitoring-for-saas-and-ecommerce': 'Reddit Keyword Monitoring Setup for SaaS & Ecommerce',
  'reddit-seo': 'Reddit SEO: How Threads Rank in Google & AI Search',
  'reddit-marketing-strategy': 'Reddit Marketing Strategy: Step-by-Step Brand Guide',
  'reddit-ai-search-optimization': 'Reddit AI Search Optimization: Earn AI Citations',
  'best-reddit-ads-agencies': 'Best Reddit Ads Agencies: 6 Paid Reddit Teams Compared',
  'how-to-choose-a-reddit-marketing-agency': 'How to Choose a Reddit Marketing Agency: Costs & Tips',
  'best-time-to-post-on-reddit': 'Best Time to Post on Reddit: Data & Timing Guide',
  'automated-reddit-marketing-tools-what-to-automate-and-avoid': 'Reddit Automation Tools: What to Automate and Avoid'
}

export function clampTitle(text, max = 58) {
  const clean = String(text || '').replace(/\u2014/g, ', ').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return (space > 24 ? cut.slice(0, space) : cut)
    .replace(/\s+(?:and|or|for|to|of|in|on|with|from|into|a|an|the)$/i, '')
    .replace(/[,:;\-\s]+$/, '')
}

export function postSeoTitle(post) {
  if (post?.slug && TITLE_OVERRIDES[post.slug]) return TITLE_OVERRIDES[post.slug]
  const explicit = (post?.seoTitle || '').trim()
  if (explicit) return clampTitle(explicit, 58)
  return clampTitle(post?.title || '', 58)
}

const DROPPED_PICTURES = {'best-reddit-ads-agencies': ['9ae6500f7e0a492c073671acae3e3513fc346ca7']}
const inJson = text => JSON.stringify(text).slice(1, -1)
function edited(post) {
  let json = JSON.stringify(post)
  for (const {slug, from, to} of BLOG_EDITS) if (slug === post.slug) json = json.replace(inJson(from), inJson(to))
  const out = JSON.parse(json), dropped = DROPPED_PICTURES[post.slug] || []
  if (!out.body) return out
  return {...out, body: out.body.filter(b => !(b._type === 'image' && dropped.some(id => (b.url || '').includes(id))))}
}
export const preparePost = post => {
  const out = edited(post)
  return {...out, minutes: out.body ? minutes(out.body) : minutesIn(out.text || '')}
}

export const escape = text => String(text || '').replace(/\u2014/g, ', ').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = block => (block.children || []).map(c => c.text).join('')
const idOf = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function headingIds(body) {
  const seen = new Map()
  return body.filter(b => b._type === 'block' && b.style === 'h2').map(b => {
    const base = idOf(plain(b)), n = (seen.get(base) || 0) + 1
    seen.set(base, n)
    return [b, n > 1 ? `${base}-${n}` : base]
  })
}
export const contents = body => headingIds(body).map(([b, id]) => [id, plain(b)])

function run(child, defs) {
  let html = escape(child.text)
  for (const mark of child.marks || []) {
    if (mark === 'strong') html = `<strong>${html}</strong>`
    else if (mark === 'em') html = `<em>${html}</em>`
    else if (mark === 'code') html = `<code>${html}</code>`
    else {
      const def = defs.find(d => d._key === mark)
      if (!def || !def.href) continue
      const href = local(def.href), away = /^https?:/.test(href) && !href.includes('reddireach.com')
      html = `<a href="${escape(href)}"${away ? ' target="_blank" rel="noopener noreferrer"' : ''}>${html}</a>`
    }
  }
  return html
}
const inline = block => (block.children || []).map(c => run(c, block.markDefs || [])).join('')
function glued(block) {
  const children = [...(block.children || [])], at = children.findLastIndex(c => /\S\s+\S/.test(c.text))
  if (at >= 0) children[at] = {...children[at], text: children[at].text.replace(/\s+(\S+\s*)$/, '\u00a0$1')}
  return {...block, children}
}

function picture(image) {
  const [, w, h] = image.url.match(/-(\d+)x(\d+)\.\w+$/) || []
  return `<figure><img src="${escape(image.url + '?w=1400&auto=format')}" alt="${escape(image.alt || '')}"${w ? ` width="${w}" height="${h}"` : ''} loading="lazy"></figure>`
}
const table = t => `<div class="table-scroll" role="region" aria-label="${escape(t.caption || 'Table')}" tabindex="0"><table style="--cols:${(t.columns || []).length}">${t.caption ? `<caption>${escape(t.caption)}</caption>` : ''}<thead><tr>${(t.columns || []).map(c => `<th scope="col">${marked(escape(c))}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${(r.cells || []).map(c => `<td>${marked(escape(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

export function prose(body, midCallout = '') {
  const ids = new Map(headingIds(body)), out = []
  const h2Blocks = body.filter(b => b._type === 'block' && b.style === 'h2')
  const midH2 = h2Blocks.length >= 2 ? h2Blocks[Math.floor(h2Blocks.length / 2)] : null
  let inserted = false
  let list = null
  for (let i = 0; i < body.length; i++) {
    const b = body[i]
    const kind = b._type === 'block' && b.listItem ? (b.listItem === 'number' ? 'ol' : 'ul') : null
    if (list && kind !== list) { out.push(`</${list}>`); list = null }
    if (midCallout && !inserted && midH2 && b === midH2) {
      out.push(midCallout)
      inserted = true
    }
    if (kind && !list) { out.push(`<${kind}>`); list = kind }
    if (kind) out.push(`<li>${inline(b)}</li>`)
    else if (b._type === 'image' && b.url) out.push(picture(b))
    else if (b._type === 'table') out.push(table(b))
    else if (b._type === 'block' && /^h[2-4]$/.test(b.style)) out.push(`<${b.style}${ids.has(b) ? ` id="${ids.get(b)}"` : ''}>${inline(glued(b))}</${b.style}>`)
    else if (b._type === 'block' && b.style === 'blockquote') out.push(`<blockquote><p>${inline(b)}</p></blockquote>`)
    else if (b._type === 'block' && plain(b).trim()) out.push(`<p>${inline(b)}</p>`)
  }
  if (list) out.push(`</${list}>`)
  if (midCallout && !inserted) out.push(midCallout)
  return out.join('')
}

export const minutesIn = text => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 230))
export const minutes = body => minutesIn(body.filter(b => b._type === 'block').map(plain).join(' '))
export const date = iso => new Date(iso).toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'})

export function related(posts, slug, many = 3) {
  const at = posts.findIndex(p => p.slug === slug), self = posts[at], picked = []
  const add = p => { if (p && p.slug !== slug && !picked.includes(p) && picked.length < many) picked.push(p) }
  add(posts[(at + 1) % posts.length])
  const shared = p => (p.cats || []).filter(c => (self.cats || []).includes(c)).length
  posts.filter(p => shared(p) > 0).sort((a, b) => shared(b) - shared(a)).forEach(add)
  posts.forEach(add)
  return picked
}

export const POSTS = RAW_POSTS.map(preparePost)
