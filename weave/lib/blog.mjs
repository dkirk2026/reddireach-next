import {BLOG} from './data.mjs'
import {marked} from './marks.mjs'
import {local} from './routes.mjs'

export const {copied: COPIED, posts: RAW_POSTS} = BLOG

export const BLOG_EDITS = [
  {slug: 'best-reddit-ads-agencies', from: ' It describes itself as an official Reddit Partner, but I did not find independent confirmation of that status in Reddit’s public directory.', to: ''},
  {slug: 'best-reddit-ads-agencies', from: 'Inflow and ReddiReach each say they are official Reddit partners.', to: 'Inflow says it is an official Reddit partner.'},
  {slug: 'best-reddit-ads-agencies', from: 'Says it is an official Reddit Partner. Not independently confirmed in Reddit’s public directory', to: 'No partner claim on its service pages'}
]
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

export const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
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
      html = `<a href="${escape(href)}"${away ? ' target="_blank" rel="noopener noreferrer"' : ''}>${marked(html)}</a>`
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

export function prose(body) {
  const ids = new Map(headingIds(body)), out = []
  let list = null
  for (const b of body) {
    const kind = b._type === 'block' && b.listItem ? (b.listItem === 'number' ? 'ol' : 'ul') : null
    if (list && kind !== list) { out.push(`</${list}>`); list = null }
    if (kind && !list) { out.push(`<${kind}>`); list = kind }
    if (kind) out.push(`<li>${marked(inline(b))}</li>`)
    else if (b._type === 'image' && b.url) out.push(picture(b))
    else if (b._type === 'table') out.push(table(b))
    else if (b._type === 'block' && /^h[2-4]$/.test(b.style)) out.push(`<${b.style}${ids.has(b) ? ` id="${ids.get(b)}"` : ''}>${b.style === 'h2' ? inline(glued(b)) : marked(inline(glued(b)))}</${b.style}>`)
    else if (b._type === 'block' && b.style === 'blockquote') out.push(`<blockquote><p>${inline(b)}</p></blockquote>`)
    else if (b._type === 'block' && plain(b).trim()) out.push(`<p>${inline(b)}</p>`)
  }
  if (list) out.push(`</${list}>`)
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
