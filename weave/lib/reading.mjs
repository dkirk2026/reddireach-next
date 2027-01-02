import {LINKS} from './facts.mjs'
import {button, faq, heading} from './parts.mjs'
import {silk} from './round4.mjs'
import {contents, date, escape, postSeoTitle, prose, related} from './blog.mjs'
import {AUTHORS, AUTHOR_PAGE, BLOG, CARDS, CHECKLIST, GROUPS, GROUP_NOUN, POST_CLUSTERS, SECTIONS, STEPS, TOPIC_ICON, TOPIC_LABEL, WAYS} from './reading-copy.mjs'
import {ROUTES, authorFile, postFile} from './routes.mjs'
import {base, figureList, named, opening} from './site-kit.mjs'
import {icon, logo} from './windows.mjs'
import {places, unlinked} from './weave-sections.mjs'
import {PLACES_ALL} from './sections-copy.mjs'
import {caseRows} from './weave-blocks.mjs'
import {RESULTS} from './case-copy.mjs'

const withServices = (parts, last = '') => [...parts, places(unlinked(parts.join('') + last), PLACES_ALL), last].join('\n')

const READ = {styles: ['reading'], scripts: ['reading']}
const stepTitle = title => title.replace(/ (\S+)$/, '&nbsp;$1')
const firstName = a => a.name.split(' ')[0]
const author = name => AUTHORS.find(a => a.name === name)
const published = html => `<!--published-->${html}<!--/published-->`
const outlet = (file, size = 20) => `<img class="logo" src="../assets/authors/${file}" alt="" width="${size}" height="${size}">`
const away = (href, inside, cls) => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${inside}</a>`
const titled = (href, text, away) => `<a href="${href}"${away ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`
const back = (href, label) => `<a class="back with" href="${href}">${icon('back', 16)}${label}</a>`
const category = c => {
  if (/YouTube|Video/i.test(c)) return `${logo('youtube.svg', 16, '')}${escape(c)}`
  if (/\bAI\b|GEO|Generative|Answer Engine/i.test(c)) return `${logo('chatgpt.svg', 16, '')}${escape(c)}`
  if (/Reddit/i.test(c)) return `${logo('reddit.svg', 16, '')}${escape(c)}`
  return escape(c)
}
const crop = (post, w, h) => `${post.img}?w=${w}&h=${h}&fit=crop&auto=format`
const cover = (post, w, h) => escape(crop(post, w, h))

const [STRATEGY, ADS, TOOLS, AI, YT] = GROUPS
export function subjectOf(cats, slug = '', title = '') {
  const all = `${(cats || []).join(' ')} ${slug} ${title}`
  if (/youtube|video/i.test(all)) return YT
  if (/\bAds?\b|Advertising|Paid/i.test(all)) return ADS
  if (/\bAI\b|GEO|Generative|Answer Engine|chatgpt|perplexity|attribution/i.test(all)) return AI
  if (/Tool|Research|Monitoring|Analytics|signals|gummysearch|api-pricing|statistics|pro-review/i.test(all)) return TOOLS
  return STRATEGY
}

export function postCluster(post) {
  const slug = String(post.slug || '').toLowerCase()
  const title = String(post.title || '').toLowerCase()
  const cats = (post.cats || []).join(' ').toLowerCase()
  if (/youtube|video/.test(slug) || /youtube/.test(title)) return 'youtube'
  if (/reddit-ads|advertise-on-reddit|paid-reddit/.test(slug) || (/paid social|reddit ads/.test(cats) && !/ecommerce|strategy|agency-instead/.test(slug))) return 'ads'
  if (/ai-search|generative-engine|chatgpt|perplexity|reddit-answers|reddit-google-deal|reddit-seo|\bgeo\b/.test(slug)) return 'geo'
  if (/reddit/.test(slug) || /nicely-network|subreddit-signals|gummysearch|shadowban/.test(slug)) return 'reddit'
  if (/\bgeo\b|\baeo\b|ai search|generative/.test(title + ' ' + cats)) return 'geo'
  return 'reddit'
}

const cardOf = post => CARDS[post.slug] || [subjectOf(post.cats, post.slug, post.title), escape(post.title), escape(post.excerpt || '')]

const card = (post, cls = '', subject = true, own = '') => { const [group, anchor, said] = cardOf(post), line = own || said; return `<article class="post-card${cls}"${CARDS[post.slug] ? '' : ' data-auto'}><span class="post-pic"><img src="${cover(post, 960, 540)}" alt="" width="960" height="540" loading="lazy"></span><span class="post-words">${subject ? `<small class="with">${category(group)}</small>` : ''}<h3>${titled(postFile(post.slug), anchor)}</h3><span class="excerpt">${line}</span><span class="meta">${date(post.publishedAt)}<span>${post.minutes} min read</span></span></span></article>` }

const more = (n, name) => { const label = `Show ${n} more ${GROUP_NOUN[name][n === 1 ? 0 : 1]}`; return `<p class="more-row" hidden><button type="button" class="button line" data-more aria-expanded="false" data-shut="${label}" data-open="Show fewer articles">${label}</button></p>` }
const topicId = name => 'topic-' + name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')
const groupList = (posts, name) => posts.slice(1).filter(p => cardOf(p)[0] === name)
const activeGroups = posts => GROUPS.filter(name => groupList(posts, name).length > 0)
const topics = posts => `<nav class="actions topics" aria-label="Blog subjects">${activeGroups(posts).map(name => button(`${logo(TOPIC_ICON[name] || 'reddit.svg', 18)}${TOPIC_LABEL[name] || name}`, '#' + topicId(name), 'line')).join('')}</nav>`
const group = (posts, name) => {
  const list = groupList(posts, name), extra = list.length - BLOG.shown
  if (!list.length) return ''
  const show = (item, i) => card(item, i >= BLOG.shown ? ' later' : '', false)
  return `<section class="part blog-group" id="${topicId(name)}"><div class="wrap">${heading(named(name))}<div class="post-grid" data-more-list>${list.map(show).join('')}</div>${extra > 0 ? more(extra, name) : ''}</div></section>`
}
const nudge = ([ask, line]) => `<section class="part nudge"><div class="wrap"><p><b>${ask}</b> ${line}</p>${button('Book a call')}</div></section>`
export const blogPage = posts => ({
  ...base({...BLOG, ...READ, file: ROUTES.blog.replace('.html', ''), kind: 'blog', spokes: [posts[0], ...activeGroups(posts).flatMap(name => groupList(posts, name))].filter(Boolean).map(item => [item.title, postFile(item.slug)])}),
  sections: () => withServices([
    `<section class="hero">${opening({...BLOG, mark: logo('reddit.svg', 22)}, `${topics(posts)}<div class="actions">${button('Book a call')}${button('Free AI visibility audit', LINKS.freeAudit, 'line')}</div>`)}</section>`,
    posts[0] ? `<section class="part blog-list"><div class="wrap">${heading(named(BLOG.latest))}${card(posts[0], ' featured')}</div></section>` : '',
    ...activeGroups(posts).map(name => group(posts, name) + (BLOG.asks[name] ? nudge(BLOG.asks[name]) : '')),
    `<section class="part nudge"><div class="wrap"><p>Use the free <a href="${LINKS.checklist}">GEO checklist</a> or run our <a href="${LINKS.freeAudit}">free AI visibility audit</a> to check crawler access and brand citations.</p></div></section>`
  ])
})

const byline = (post, a) => `<div class="byline">${a ? `<img src="../assets/team/${a.photo}" alt="" width="44" height="44"><span><a href="${authorFile(a.slug)}">${a.name}</a>` : '<span>'}<small>${date(post.publishedAt)}${post.contentUpdatedAt && date(post.contentUpdatedAt) !== date(post.publishedAt) ? `<span>Updated ${date(post.contentUpdatedAt)}</span>` : ''}<span>${post.minutes} min read</span></small></span></div>`
const writer = a => a ? `<aside class="writer"><img src="../assets/team/${a.photo}" alt="${a.name}" width="88" height="88"><div><small>Written by</small><b><a href="${authorFile(a.slug)}">${a.name}</a></b><p>${a.summary}</p><a class="with go" href="${authorFile(a.slug)}">Read ${firstName(a)}’s story${icon('arrow', 15)}</a></div></aside>` : ''

const railCta = cluster => `<aside class="post-cta-card" data-post-rail-cta><p class="post-cta-label">${logo(cluster.sign, 18)}<span>${cluster.label}</span></p><p class="post-cta-title">${cluster.railTitle}</p><p class="post-cta-copy">${cluster.railLead}</p><div class="post-cta-actions">${button('Book a strategy call', LINKS.book, 'main')}${button('Free AI visibility audit', LINKS.freeAudit, 'line')}</div><p class="post-cta-links"><a href="${LINKS.pricing}">Pricing</a> · <a href="${LINKS.cases}">Case studies</a></p></aside>`

const midCallout = cluster => `<aside class="article-callout" data-article-callout="${cluster.serviceKey}"><div class="article-callout-head"><span class="with">${logo(cluster.sign, 20)}<b>${cluster.label} with ReddiReach</b></span><a href="${LINKS.pricing}">Plans from $2,000/mo</a></div><p class="article-callout-title">${cluster.midHeading}</p><p class="article-callout-lead">${cluster.midLead}</p><div class="article-callout-proof">${cluster.proofs.map(p => `<a class="proof-chip" href="${p.href}"><img src="../assets/clients/${p.mark}" alt="" width="22" height="22"><span><b>${p.client}: ${p.stat}</b><small>${p.sub}</small></span></a>`).join('')}</div><div class="article-callout-actions">${button(cluster.primaryCta[0], cluster.primaryCta[1], 'main')}${button(cluster.secondaryCta[0], cluster.secondaryCta[1], 'line')}</div></aside>`

const searchTitle = post => postSeoTitle(post)
const searchLine = post => (post.metaDescription || '').trim() || post.excerpt || ''
export const postPage = (post, posts) => {
  const a = author(post.author)
  const clusterKey = postCluster(post)
  const cluster = POST_CLUSTERS[clusterKey]
  const toc = contents(post.body || [])
  const facts = {kind: 'post', ogType: 'article', ogImage: cover(post, 1200, 630), image: post.img ? crop(post, 1200, 630) : undefined, published: post.publishedAt, modified: post.contentUpdatedAt || post.publishedAt, writer: a ? [a.name, a.slug] : (post.author ? [post.author] : null)}
  const finaleLinks = [
    ['Book a strategy call', LINKS.book, 'main'],
    ['Free AI visibility audit', LINKS.freeAudit, 'line'],
    [cluster.serviceLabel, LINKS[cluster.serviceKey], 'line'],
    ['Pricing', LINKS.pricing, 'line']
  ]
  return {
    ...base({...READ, ...facts, file: postFile(post.slug).replace('.html', ''), name: post.title, title: escape(searchTitle(post)), meta: escape(searchLine(post)), head: post.title, lead: post.excerpt, finale: [cluster.finale[0], cluster.finale[1], finaleLinks]}),
    sections: () => [
      `<section class="hero post-hero"><div class="wrap post-top"><div class="post-intro">${back(ROUTES.blog, 'Reddit & AI search blog')}<p class="post-cats">${(post.cats || []).map(c => `<span class="with">${category(c)}</span>`).join('')}</p><h1>${escape(post.title)}</h1>${published(`<p class="lead">${escape(post.excerpt)}</p>`)}${byline(post, a)}</div><figure class="post-cover"><img src="${cover(post, 1600, 900)}" alt="${escape(post.title)}" width="1600" height="900"></figure></div></section>`,
      `<section class="part post-body"><div class="wrap post-layout"><div class="post-rail">${toc.length ? `<nav class="contents" aria-label="Contents" data-contents><b>Contents</b><ol>${toc.map(([id, text]) => `<li><a href="#${id}">${escape(text)}</a></li>`).join('')}</ol></nav>` : ''}${railCta(cluster)}</div><article class="article">${published(prose(post.body || [], midCallout(cluster)))}${writer(a)}</article></div></section>`,
      places(cluster.relatedServices, {title: 'Related ReddiReach services', lead: 'Explore how our team turns Reddit, YouTube, SEO, and AI search into measurable pipeline.'}),
      `<section class="part related wash"><div class="wrap">${heading('Keep reading')}<div class="post-grid">${related(posts, post.slug).map(p => card(p)).join('')}</div></div></section>`
    ].join('\n')
  }
}

const tick = (part, step, i) => `<label class="tick"><input type="checkbox" data-ck="${part.key}-${i}"><span class="box" aria-hidden="true">${icon('tick', 14)}</span><span class="tick-text">${step.text}</span>${step.marks.length ? `<span class="tick-marks">${step.marks.map(([file, name]) => logo(file, 20, name)).join('')}</span>` : ''}</label>`
const part = (p, n) => `<div class="ck-part" id="ck-${p.key}" data-ck-part="${p.key}"><header><span class="ck-num" aria-hidden="true"><span>${String(n + 1).padStart(2, '0')}</span>${icon('tick', 18)}</span><div><h2>${p.title.replace(' & ', ' &amp;&nbsp;')}</h2><p>${p.blurb}</p></div><button type="button" class="ck-copy" data-copy="section">${icon('copy', 16)}<span>Copy steps</span></button></header><div class="ck-list">${p.steps.map((s, i) => tick(p, s, i)).join('')}</div></div>`
const manual = ({said, label, close} = CHECKLIST.manual) => `<div class="ck-manual" data-manual hidden><p role="alert">${said}</p><textarea aria-label="${label}" rows="8" readonly data-manual-text></textarea><button type="button" class="button line" data-manual-close>${close}</button></div>`
const tally = () => `<aside class="ck-side"><div class="ck-card"><p class="ck-count" aria-live="polite"><b data-done>0</b> of ${STEPS} steps reviewed</p><div class="ck-bar" aria-hidden="true"><i data-bar></i></div><p class="ck-note">${CHECKLIST.note}</p><p class="ck-saved">${CHECKLIST.saved}</p>
  <ol class="ck-index">${SECTIONS.map(p => `<li data-ck-tally="${p.key}"><span>${(p.short || p.title).replace('&', '&amp;')}</span><small><b data-of>0</b>/${p.steps.length}</small></li>`).join('')}</ol>
  <button type="button" class="button line" data-copy="all">${icon('copy', 16)}<span>Copy all ${STEPS} steps</span></button>${button('Run free AI visibility audit', LINKS.freeAudit, 'main')}<p class="ck-example"><small>${CHECKLIST.exampleLabel}</small><code>${CHECKLIST.example}</code></p><div class="ck-finish" data-soft-nudge hidden><p>${CHECKLIST.softNudge}</p>${button('Get a free AI audit', LINKS.freeAudit, 'line')}</div><div class="ck-finish" data-finish hidden><p>${CHECKLIST.done}</p>${button('Book a call')}</div>${manual()}</div></aside>`
export const checklistPage = () => ({
  ...base({...CHECKLIST, ...READ, file: ROUTES.checklist.replace('.html', ''), mark: icon('tick', 16), kind: 'tool', faqs: CHECKLIST.faqs}),
  sections: () => withServices([
    `<section class="hero">${opening(CHECKLIST, `<div class="actions">${CHECKLIST.start ? `<p class="nudge-line">${CHECKLIST.start}</p>` : ''}${button('Start the checklist', '#checklist')}${button('Free AI visibility audit', LINKS.freeAudit, 'line')}</div>`)}</section>`,
    `<section class="part checklist" id="checklist" data-checklist ${Object.entries(CHECKLIST.messages).map(([key, text]) => `data-${key}="${text}"`).join(' ')}><div class="wrap ck-layout">${tally()}<p class="ck-mini" aria-hidden="true"><b data-done>0</b> of ${STEPS} steps reviewed</p><p class="ck-note ck-phone">${CHECKLIST.note}</p><div class="ck-parts">${SECTIONS.map(part).join('')}</div></div></section>`,
  ], faq('Questions about the GEO checklist', CHECKLIST.faqs))
})

const careerRow = c => `<li class="career-row"><div class="career-link">${c.logo ? outlet(c.logo, 30) : `<span class="career-icon">${icon(c.icon, 17)}</span>`}<span><b>${c.url ? titled(c.url, c.org, true) : c.org}</b><small>${c.role}</small></span><em>${c.period}</em></div></li>`
const video = v => `<article class="feature-card"><span class="with">${outlet(v.logo, 22)}<b>${v.show}</b><small>Video</small></span><strong>${titled(`https://www.youtube.com/watch?v=${v.id}`, v.title, true)}</strong><em>${v.date}</em></article>`
const feature = f => `<article class="feature-card"><span class="with">${outlet(f.logo, 22)}<b>${f.outlet}</b><small>${f.kind}</small></span><strong>${titled(f.url, f.title, true)}</strong><em>${f.date}</em></article>`
const other = o => `<article class="other">${silk(WAYS[o.slug], `<img src="../assets/team/${o.photo}" alt="" width="84" height="84">`, 'other-ground')}<span><b>${titled(authorFile(o.slug), o.name)}</b><small>${AUTHOR_PAGE[o.slug].eyebrow}</small></span>${icon('arrow', 18)}</article>`
export const authorPage = (a, posts) => {
  const name = firstName(a), written = posts.filter(p => p.author === a.name), at = AUTHOR_PAGE[a.slug]
  const story = `<section class="part author-story wash"><div class="wrap">${figureList(a.highlights.map(h => [h.big, h.label]))}</div><div class="wrap story-grid"><div class="story"><h2>${named(a.storyTitle)}</h2>${a.story.map(p => `<p>${p}</p>`).join('')}</div><aside class="career"><h3>Career</h3><ul>${a.career.map(careerRow).join('')}</ul></aside></div></section>`
  const helps = `<div class="author-help"><h2>${named(at.helps)}</h2><ol>${a.expertise.map((e, i) => `<li><small>${String(i + 1).padStart(2, '0')}</small><div><h3>${stepTitle(e.title)}</h3><p>${e.body}</p></div></li>`).join('')}</ol><p class="author-help-link">${at.service}</p></div>`
  return {
    ...base({...READ, file: authorFile(a.slug).replace('.html', ''), kind: 'person', role: a.role, sameAs: a.profiles.map(p => p.url), name: a.name, title: at.title, meta: at.meta, head: a.name, lead: a.summary, finale: at.finale}),
    sections: () => withServices([
      `<section class="hero author-hero"><div class="wrap author-top"><div class="author-words">${back(`${ROUTES.about}#team`, 'About ReddiReach')}<p class="eyebrow">${at.eyebrow}</p><h1>${a.name}</h1><p class="lead">${a.summary}</p><p class="profiles">${a.profiles.filter(p => p.label === 'LinkedIn').map(p => away(p.url, `${outlet(p.logo, 18)}${a.name} on LinkedIn`, 'with profile')).join('')}</p><div class="actions"><p class="nudge-line">${at.nudge}</p>${button('Book a call')}${button('Free AI audit', LINKS.freeAudit, 'line')}</div>${helps}</div>${silk(WAYS[a.slug], `<img class="author-face" src="../assets/team/${a.photo}" alt="${a.name}" width="260" height="260">`, 'author-ground')}</div></section>`,
      story,
      caseRows('Verified client results', RESULTS),
      at.ask ? nudge(at.ask) : '',
      a.videos.length ? `<section class="part wash media"><div class="wrap">${heading(named(at.heard))}<div class="feature-grid">${a.videos.map(video).join('')}</div></div></section>` : '',
      `<section class="part${a.videos.length ? '' : ' wash'} media"><div class="wrap">${heading(named(at.featured))}<div class="feature-grid">${a.features.map(feature).join('')}</div></div></section>`,
      written.length ? `<section class="part wash media"><div class="wrap"><div class="split">${heading(named(at.articles || `${name}’s latest articles`))}${button(`${logo('reddit.svg', 18)}Reddit & AI search blog`, ROUTES.blog, 'line')}</div><div class="post-grid">${written.slice(0, 3).map(p => card(p, '', true, at.cards?.[p.slug])).join('')}</div></div></section>` : '',
    ], `<section class="part"><div class="wrap">${heading('Meet more of the&nbsp;team')}<div class="other-row">${AUTHORS.filter(o => o !== a).map(other).join('')}</div></div></section>`)
  }
}

export const readingPages = posts => [blogPage(posts), ...posts.map(p => postPage(p, posts)), checklistPage(), ...AUTHORS.map(a => authorPage(a, posts))]
