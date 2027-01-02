import {CLIENTS as VERIFIED_CLIENTS, LINKS, PLANS} from './facts.mjs'
import {button, heading, serviceSign, wordmark} from './parts.mjs'
import {PLATFORMS} from './platforms.mjs'
import {buy, has, price} from './round3.mjs'
import {bend, chip, sentences, when} from './round4.mjs'
import {answerWin, googleWin, icon, logo, threadWin, threadsWin} from './weave-windows.mjs'
import {channels} from './weave-help.mjs'
import {TEAM} from './site-copy.mjs'
import {RESULTS, STUDIES} from './case-copy.mjs'

export const WEAVE_SERVICES = [
  {id: 'reddit', name: 'Reddit marketing', sign: 'reddit.svg', line: 'Posts and replies in relevant Reddit threads'},
  {id: 'ads', name: 'Reddit advertising', sign: 'reddit.svg', line: 'Targeting, ad tests and conversion tracking'},
  {id: 'subreddits', name: 'Subreddit management', sign: 'reddit.svg', line: 'Create and moderate your own community'},
  {id: 'reputation', name: 'Reddit reputation management', sign: 'reddit.svg', line: 'Track mentions and respond to complaints'},
  {id: 'saas', name: 'Reddit marketing for SaaS', sign: 'reddit.svg', line: 'Answer software comparison threads'},
  {id: 'youtube', name: 'YouTube marketing', sign: 'youtube.svg', line: 'Videos planned around buyer questions'},
  {id: 'seo', name: 'SEO', sign: 'google.svg', line: 'Technical SEO and fact-checked articles'},
  {id: 'links', name: 'Link building', sign: null, line: 'Editorial outreach to relevant publications'},
  {id: 'geo', name: 'AI search', sign: 'chatgpt.svg', line: 'Track what AI answers say about you'}
]
export const WEAVE_ABOUT = 'ReddiReach is a Reddit marketing and AI search agency helping brands earn citations across Reddit, YouTube, Google, and AI answers.'
const founders = TEAM.map(t => t.name.replaceAll(' ', '&nbsp;'))
const team = `Our team: ${founders.slice(0, -1).join(', ')} and ${founders.at(-1)}`
export const ask = (line, extra = null) => `<section class="part call"><div class="wrap"><div class="call-box"><div class="call-faces">${TEAM.map(t => `<img class="call-face" src="../assets/team/${t.photo}" alt="${t.name}" width="56" height="56" loading="lazy">`).join('')}</div>
  <div class="call-words"><p class="call-who" data-shared="team">${team}</p><p class="nudge-line">${line}</p></div><div class="call-actions">${button('Book a call')}${extra ? button(extra[0], extra[1], 'line') : ''}</div></div></div></section>`

export const caseRows = (title, list) => list.length ? `<section class="part case-list more-cases"><div class="wrap">${heading(title)}<div class="place-list" data-shared="cases">${list.map(r => `<article class="place"><span class="sign-icon"><img src="../assets/clients/${r.mark}" alt="" width="24" height="24"></span><div class="place-words"><h3><a href="${LINKS[r.id]}">${r.title}</a></h3><p class="case-line">${r.card}</p></div>${icon('arrow', 18)}</article>`).join('')}</div></div></section>` : ''

const CASE_HERO_STAT = {
  confluence: ['44%', 'of tracked AI answers'],
  knew: ['19%', 'of Google AI Overviews'],
  protoface: ['975', 'sign-ups (94% ChatGPT)']
}
export const caseShowcase = (title = 'Verified client results', lead = 'Real AI visibility, Google AI Overview, and sign-up gains tracked across client campaigns.') => `<section class="part case-showcase wash" id="results"><div class="wrap"><div class="split">${heading(title, lead)}${button('See all case studies', LINKS.cases, 'line')}</div><div class="case-cards" data-shared="case-cards">${STUDIES.map(c => { const [stat, unit] = CASE_HERO_STAT[c.id] || [c.top[0][1], c.menu]; return `<article class="case-card"><div class="case-card-top"><span class="case-card-client"><img src="../assets/clients/${c.mark}" alt="" width="24" height="24"><b>${c.client}</b></span><small>${c.snapshot.period}</small></div><p class="case-card-stat"><b>${stat}</b><span>${unit}</span></p><p class="case-card-summary">${c.card}</p><p class="case-card-go"><a href="${LINKS[c.id]}">Read ${c.client} case study${icon('arrow', 16)}</a></p></article>` }).join('')}</div></div></section>`

const resultsMenu = () => `<details class="fly"><summary>Results${icon('down', 14)}</summary><div><p class="item"><span class="sign-icon">${icon('report', 18)}</span><span><a href="${LINKS.cases}"><b>All case studies</b></a><small>Confluence, Knew Health &amp; Protoface</small></span></p>${RESULTS.map(r => `<p class="item"><span class="sign-icon"><img src="../assets/clients/${r.mark}" alt="" width="22" height="22"></span><span><a href="${LINKS[r.id]}"><b>${r.name}</b></a><small>${r.line}</small></span></p>`).join('')}</div></details>`
const toolsMenu = () => `<details class="fly"><summary>Tools${icon('down', 14)}</summary><div>
  <p class="item"><span class="sign-icon">${logo('eyes.png', 20)}</span><span><a href="${LINKS.freeAudit}"><b>Free AI visibility audit</b></a><small>Score your domain in seconds</small></span></p>
  <p class="item"><span class="sign-icon">${icon('tick', 18)}</span><span><a href="${LINKS.checklist}"><b>GEO checklist</b></a><small>35-step AI search audit</small></span></p>
  <p class="item"><span class="sign-icon">${logo('reddit.svg', 20)}</span><span><a href="${LINKS.shadowban}"><b>Shadowban checker</b></a><small>Instant Reddit account check</small></span></p>
</div></details>`

export const weaveHeader = (all = WEAVE_SERVICES, services = all.filter(s => s.top !== false)) => `<header class="top"><div class="wrap"><a class="brand" href="${LINKS.home}">${wordmark}</a>
  <nav class="menu" aria-label="Main"><details class="fly"><summary>Services${icon('down', 14)}</summary><div>${services.map(s => `<p class="item">${serviceSign(s)}<span><a href="${LINKS[s.id]}"><b>${s.name}</b></a><small>${s.line}</small></span></p>`).join('')}</div></details>${resultsMenu()}<a href="#pricing">Pricing</a><a href="${LINKS.about}">About</a><a href="${LINKS.blog}">Blog</a>${toolsMenu()}</nav>
  <div class="top-cta"><a class="top-audit" href="${LINKS.freeAudit}">Free audit</a>${button('Book a call')}</div><details class="burger"><summary aria-label="Menu">${icon('menu', 24)}</summary><div>${[...services.filter(s => !s.guide).map(s => [s.name, LINKS[s.id]]), ['All case studies', LINKS.cases], ...RESULTS.map(r => [`${r.name} case study`, LINKS[r.id]]), ['Pricing', '#pricing'], ['About', LINKS.about], ['Blog', LINKS.blog], ['Free AI visibility audit', LINKS.freeAudit], ['GEO checklist', LINKS.checklist], ['Shadowban checker', LINKS.shadowban]].map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</div></details></div></header>`

const COLUMNS = services => [['Services', services.filter(s => !s.guide).map(s => [s.name, s.id])], ['Results', [['All case studies', 'cases'], ...RESULTS.map(r => [r.name, r.id])]], ['Company', [['About', 'about'], ['Pricing', 'pricing'], ['Blog', 'blog'], ['Free AI visibility audit', 'freeAudit'], ['GEO checklist', 'checklist'], ['Shadowban checker', 'shadowban']]], ['Legal', [['Privacy', 'privacy'], ['Terms', 'terms'], ['Cookies', 'cookies']]]]
export const weaveFooter = (services = WEAVE_SERVICES, about = WEAVE_ABOUT) => `<footer class="foot on-lines"><div class="wrap"><div class="foot-top"><div><a class="brand" href="${LINKS.home}">${wordmark}</a><p>${about}</p></div>${COLUMNS(services).map(([name, list]) => `<div><p class="foot-label">${name}</p><ul>${list.map(([label, key]) => `<li><a href="${LINKS[key]}">${label}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <div class="foot-end"><span>© 2027 ReddiReach</span><a href="${LINKS.linkedin}">${logo('linkedin.png', 18)}LinkedIn</a></div></div></footer>`

export const actions = (second = ['Get a free audit', LINKS.freeAudit], first = null) => `<div class="actions">${first ? button(first[0], first[1]) + button('Book a call', undefined, 'line') : button('Book a call') + (second ? button(second[0], second[1], 'line') : '')}</div>`
export const proof = (evidence = []) => evidence.length ? `<p class="proof" data-shared="proof">${evidence.map(line => `<span>${line}</span>`).join('')}</p>` : ''

export const LOGOS_ALLOWED = true
export const clients = (line = '500+ companies served since 2018. Published case studies:') => LOGOS_ALLOWED
  ? `<section class="clients"><div class="wrap"><p><b>${line || '500+ companies served since 2018.'}</b> Featured live case studies.</p><ul>${VERIFIED_CLIENTS.map(([name, file, high]) => `<li><img src="../assets/clients/${file}" alt="${name}" style="height:${high}px"></li>`).join('')}</ul></div></section>`
  : ''

export const hero = look => `<section class="hero"><div class="wrap opening"><h1>${sentences(look.head)}</h1><p class="lead">${look.lead}</p>${actions(['Get a free AI audit', LINKS.freeAudit])}${proof(look.evidence)}</div>${channels()}</section>`

const jobAsk = line => `<div class="actions job-ask"><p class="nudge-line">${line}</p>${button('Book a call')}${button('Free AI audit', LINKS.freeAudit, 'line')}</div>`
export const points = list => `<ul class="points">${list.map(([lead, text, sign]) => `<li>${sign ? logo(sign, 18) : icon('tick', 16)}<span><b>${lead}</b> ${text}</span></li>`).join('')}</ul>`
export const jobs = (grounds, paint, cls, list, ask = null) => `<section class="part jobs ${cls}"><div class="wrap">${list.map(([title, text, chips, picture, said = []], i) => `<article class="job"><div><h2>${title}</h2><p class="lead">${text}</p>${said.length ? points(said) : ''}${chips.length ? `<ul class="chips">${chips.map(chip).join('')}</ul>` : ''}${ask && ask.at === i ? jobAsk(ask.line) : ''}</div>${paint(grounds[i], `<div class="shown">${picture()}</div>`)}</article>`).join('')}</div></section>`

export const REDDIT_LIFE = [
  ['The question', 'A buyer asks which tool to pick', 'A 10-person team asks r/smallbusiness which project tool to use. We look for questions like this across the communities your buyers read.', () => threadsWin(5), [
    ['Search terms.', 'Your category, your competitors’ names and the problems you solve.'],
    ['Buying intent.', 'Threads ranked by how close the person asking is to choosing.'],
    ['Community rules.', 'Read before anyone replies, so the reply is allowed.']
  ]],
  ['Your reply', 'Your company replies under its own name', 'Say who you represent, then ask whether the team needs to track billable hours. A useful question or tip earns more trust than a pitch.', () => threadWin({text: false}), [
    ['Written by people.', 'Our writers draft every reply, with no bots or automated posting.'],
    ['From your brand profile.', 'Readers see your company’s name beside the reply.'],
    ['Logged with a link.', 'You get a live link to every reply we publish.']
  ]],
  ['On Google', 'Does Google show the thread?', `Reddit threads often rank in Google for buying questions. Our <a href="${LINKS.home}">Reddit and AI search agency</a> checks the Google results for the same question, so you know which replies keep being read.`, googleWin, [
    ['Ranking threads.', 'Which threads appear for the searches your buyers make.'],
    ['Your reply’s place.', 'Whether your reply is easy to find in the thread Google shows.'],
    ['Clicks to you.', 'Visits to your own pages from those searches, in Search Console.']
  ]],
  ['In AI answers', 'Which AI answers cite the thread?', 'AI&nbsp;Peekaboo shows which answers link to the thread and whether they name you. If an answer cites the thread but leaves you out, the reply may need more detail.', answerWin, [
    ['Six+ AI platforms.', 'ChatGPT, Claude, Gemini, Perplexity, Google AI Mode, and AI Overviews.'],
    ['The cited source.', 'The thread, page or video each answer links to.'],
    ['Mentions of you.', 'Whether the answer names your brand, and beside whom.']
  ]]
]
export const journey = ({title = 'How one thread works for you', list = REDDIT_LIFE, id = 'how'} = {}) => `<section class="part life" id="${id}"><div class="wrap">${heading(title, '', 'middle')}
  ${list.map(([label, h3, text, picture, said = []], i) => `<article class="stop"><div>${when(label)}<h3>${h3}</h3><p class="lead">${text}</p>${said.length ? points(said) : ''}</div><div class="stop-pic">${picture()}</div></article>${i < list.length - 1 ? bend(i, null) : ''}`).join('')}</div></section>`

const fan = down => {
  const paths = Array.from({length: 11}, (_, n) => { const a = 100 + (n - 5) * 15, b = 100 - (n - 5) * 15; return down ? `M${a} 0C${a} 60 ${b} 60 ${b} 120` : `M0 ${a}C60 ${a} 60 ${b} 120 ${b}` })
  return `<svg class="${down ? 'join-down' : 'join-across'}" viewBox="${down ? '0 0 200 120' : '0 0 120 200'}" preserveAspectRatio="none" aria-hidden="true">${paths.map(p => `<path d="${p}"/>`).join('')}${paths.filter((_, n) => n % 3 === 1).map((p, k) => `<path class="pulse" pathLength="1" style="--k:${k}" d="${p}"/>`).join('')}</svg>`
}
export const steps = ({title, list, id = 'how', cls = 'wash'}) => `<section class="part steps ${cls}" id="${id}"><div class="wrap">${heading(title, '', 'middle')}<ol class="steps-row">${list.map(([name, text], i) => `<li class="step">${i ? fan(false) + fan(true) : ''}<small>Step ${i + 1}</small><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol></div></section>`

const [growth, search, custom] = PLANS
export const WEAVE_LADDER = [
  {id: 'reddit', name: growth.name, on: ['reddit'], price: growth.price, per: growth.per, line: 'For teams with SEO covered.', cta: 'Start Reddit Growth', href: 'book',
    total: '$6,000 minimum over three months',
    has: ['Monthly posts and comments', 'Strategy and target subreddits', 'Profile setup and management', 'Weekly report and monthly review', 'A live link to each post', 'AI&nbsp;Peekaboo access']},
  {id: 'youtube', name: 'YouTube Growth', on: ['youtube'], price: '$2,000', per: 'a month', line: 'For products that demo well.', cta: 'Start YouTube Growth', href: 'book',
    total: 'Term agreed on kickoff',
    has: ['Tracking which videos AI cites', 'Topics your category is missing', 'Video plans for buyer questions', 'Script, edit or filming support', 'Titles and chapters AI can read', 'AI&nbsp;Peekaboo access']},
  {id: 'search', name: search.name, on: ['reddit', 'youtube', 'google', 'chatgpt'], price: search.price, per: search.per, line: 'For teams that want SEO too.', cta: 'Start AI Search', href: 'book', best: true,
    total: '$15,000 minimum over three months',
    has: ['The full Reddit Growth plan', '8 fact-checked articles a month', 'Technical SEO audit and fixes', 'AI crawler tracking', 'Link outreach, placements extra', 'Optional YouTube scope on kickoff']},
  {id: 'custom', name: custom.name, on: ['reddit', 'youtube', 'google'], price: 'Custom', per: '', line: 'For PR, analytics and more.', cta: 'Request a custom plan', href: 'book',
    total: 'Term agreed on kickoff',
    has: ['Unlimited subreddits and posts', 'Digital PR mentions', 'Content marketing and SEO', 'Priority support', 'Custom analytics integration', 'Dedicated account manager']}
]
export const CUSTOM = custom
const band = on => `<div class="band">${on.map(id => `<span class="p-${id}">${logo(PLATFORMS[id][1], 24, PLATFORMS[id][0])}</span>`).join('')}</div>`
const pack = (p, h = 'h3') => `<article class="package${p.best ? ' best' : ''}" data-plan="${p.id}">${band(p.on)}<div class="package-body"><${h}>${p.name}</${h}><p class="line">${p.line}</p>${price(p)}${p.total ? `<p class="total">${p.total}</p>` : '<p class="total" aria-hidden="true"></p>'}${buy(p)}${has(p)}</div></article>`
export const TERMS = 'Reddit Growth and YouTube Growth are $2,000 a month each. AI Search Optimization ($5,000 a month) bundles Reddit Growth, 8 monthly articles, technical SEO, editorial outreach, AI crawler tracking, and optional YouTube scope set on kickoff. Placement fees are extra. Reddit Growth and AI Search Optimization have a three-month minimum; YouTube Growth and Custom terms are agreed on kickoff.'
const ladder = first => [...WEAVE_LADDER.filter(p => p.id === first), ...WEAVE_LADDER.filter(p => p.id !== first)]
export const plans = (first = 'reddit', h = 'h3') => `<div class="ladder" data-shared="plans">${ladder(first).map(p => pack(p, h)).join('')}</div>
  <div class="actions middle"><p class="nudge-line">Not sure which plan fits your goals?</p>${button('Get a free AI visibility audit', LINKS.freeAudit, 'line')}</div>`
export const pricing = (cls = '', title = 'Reddit marketing & AI search pricing', lead = TERMS, first = 'reddit') => `<section class="part ${cls}" id="pricing"><div class="wrap">${title ? heading(title, lead) : ''}${plans(first)}</div></section>`
