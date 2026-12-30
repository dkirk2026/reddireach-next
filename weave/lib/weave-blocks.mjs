import {LINKS, PLANS} from './facts.mjs'
import {button, heading, serviceSign, wordmark} from './parts.mjs'
import {PLATFORMS} from './platforms.mjs'
import {has, price} from './round3.mjs'
import {bend, chip, sentences, when} from './round4.mjs'
import {answerWin, googleWin, icon, logo, threadWin, threadsWin} from './weave-windows.mjs'
import {MODELS} from './facts.mjs'
import {channels} from './weave-help.mjs'
import {TEAM} from './site-copy.mjs'
import {RESULTS} from './case-copy.mjs'

export const WEAVE_SERVICES = [
  {id: 'reddit', name: 'Reddit marketing', sign: 'reddit.svg', line: 'Posts and replies in relevant Reddit threads'},
  {id: 'ads', name: 'Reddit advertising', sign: 'reddit.svg', line: 'Targeting, ad tests and conversion tracking', top: false},
  {id: 'subreddits', name: 'Subreddit management', sign: 'reddit.svg', line: 'Create and moderate your own community'},
  {id: 'reputation', name: 'Reddit reputation management', sign: 'reddit.svg', line: 'Track mentions and respond to complaints'},
  {id: 'saas', name: 'Reddit marketing for SaaS', sign: 'reddit.svg', line: 'Answer software comparison threads', top: false},
  {id: 'youtube', name: 'YouTube marketing', sign: 'youtube.svg', line: 'Videos planned around buyer questions'},
  {id: 'seo', name: 'SEO', sign: 'google.svg', line: 'Technical SEO and fact-checked articles'},
  {id: 'links', name: 'Link building', sign: null, line: 'Editorial outreach to relevant publications'},
  {id: 'geo', name: 'AI search', sign: 'chatgpt.svg', line: 'Track what AI answers say about you'}
]
export const WEAVE_ABOUT = 'ReddiReach is an organic search agency for Reddit, YouTube, Google and AI answers.'
const founders = TEAM.map(t => t.name.replaceAll(' ', '&nbsp;'))
const team = `Our team: ${founders.slice(0, -1).join(', ')} and ${founders.at(-1)}`
export const ask = line => `<section class="part call"><div class="wrap"><div class="call-box"><div class="call-faces">${TEAM.map(t => `<img class="call-face" src="../assets/team/${t.photo}" alt="${t.name}" width="56" height="56" loading="lazy">`).join('')}</div>
  <div class="call-words"><p class="call-who" data-shared="team">${team}</p><p class="nudge-line">${line}</p></div>${button('Book a call')}</div></div></section>`

export const caseRows = (title, list) => list.length ? `<section class="part case-list more-cases"><div class="wrap">${heading(title)}<div class="place-list" data-shared="cases">${list.map(r => `<article class="place"><span class="sign-icon"><img src="../assets/clients/${r.mark}" alt="" width="24" height="24"></span><div class="place-words"><h3><a href="${LINKS[r.id]}">${r.title}</a></h3><p class="case-line">${r.card}</p></div>${icon('arrow', 18)}</article>`).join('')}</div></div></section>` : ''
const resultsMenu = () => `<details class="fly"><summary>Results${icon('down', 14)}</summary><div>${RESULTS.map(r => `<p class="item"><span class="sign-icon"><img src="../assets/clients/${r.mark}" alt="" width="22" height="22"></span><span><a href="${LINKS[r.id]}"><b>${r.name}</b></a><small>${r.line}</small></span></p>`).join('')}</div></details>`
export const weaveHeader = (all = WEAVE_SERVICES, services = all.filter(s => s.top !== false)) => `<header class="top"><div class="wrap"><a class="brand" href="${LINKS.home}">${wordmark}</a>
  <nav class="menu" aria-label="Main"><details class="fly"><summary>Services${icon('down', 14)}</summary><div>${services.map(s => `<p class="item">${serviceSign(s)}<span><a href="${LINKS[s.id]}"><b>${s.name}</b></a><small>${s.line}</small></span></p>`).join('')}</div></details>${resultsMenu()}<a href="#pricing">Pricing</a><a href="${LINKS.about}">About</a><a href="${LINKS.blog}">Blog</a><a href="${LINKS.checklist}">GEO checklist</a></nav>
  ${button('Book a call')}<details class="burger"><summary aria-label="Menu">${icon('menu', 24)}</summary><div>${[...services.filter(s => !s.guide).map(s => [s.name, LINKS[s.id]]), ...RESULTS.map(r => [`${r.name} case study`, LINKS[r.id]]), ['Pricing', '#pricing'], ['About', LINKS.about], ['Blog', LINKS.blog], ...services.filter(s => s.guide).map(s => [s.guide, LINKS[s.id]]), ['GEO checklist', LINKS.checklist]].map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</div></details></div></header>`

const COLUMNS = services => [['Services', services.filter(s => !s.guide).map(s => [s.name, s.id])], ['Results', RESULTS.map(r => [r.name, r.id])], ['Company', [['About', 'about'], ['Pricing', 'pricing'], ['Blog', 'blog'], ...services.filter(s => s.guide).map(s => [s.guide, s.id]), ['GEO checklist', 'checklist'], ['Shadowban checker', 'shadowban']]], ['Legal', [['Privacy', 'privacy'], ['Terms', 'terms'], ['Cookies', 'cookies']]]]
export const weaveFooter = (services = WEAVE_SERVICES, about = WEAVE_ABOUT) => `<footer class="foot on-lines"><div class="wrap"><div class="foot-top"><div><a class="brand" href="${LINKS.home}">${wordmark}</a><p>${about}</p></div>${COLUMNS(services).map(([name, list]) => `<div><p class="foot-label">${name}</p><ul>${list.map(([label, key]) => `<li><a href="${LINKS[key]}">${label}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <div class="foot-end"><span>© 2026 ReddiReach</span><a href="${LINKS.linkedin}">${logo('linkedin.png', 18)}LinkedIn</a></div></div></footer>`

export const actions = (second = ['How we work', '#how'], first = null) => `<div class="actions">${first ? button(first[0], first[1]) + button('Book a call', undefined, 'line') : button('Book a call') + (second ? button(second[0], second[1], 'line') : '')}</div>`
export const proof = (evidence = []) => evidence.length ? `<p class="proof" data-shared="proof">${evidence.map(line => `<span>${line}</span>`).join('')}</p>` : ''
const CLIENTS = [['Confluence Retreats', 'confluence-retreats.png', 40], ['Protoface', 'protoface.png', 26], ['Knew Health', 'knew-health.svg', 26], ['Flexzo', 'flexzo.svg', 26]]
export const LOGOS_ALLOWED = false
export const clients = (line = '500+ companies served since 2018.') => LOGOS_ALLOWED
  ? `<section class="clients"><div class="wrap"><p><b>${line}</b></p><ul>${CLIENTS.map(([name, file, high]) => `<li><img src="../assets/clients/${file}" alt="${name}" style="height:${high}px"></li>`).join('')}</ul></div></section>`
  : ''

export const hero = look => `<section class="hero"><div class="wrap opening"><h1>${sentences(look.head)}</h1><p class="lead">${look.lead}</p>${actions(['See pricing', '#pricing'])}${proof(look.evidence)}</div>${channels()}</section>`

const jobAsk = line => `<div class="actions job-ask"><p class="nudge-line">${line}</p>${button('Book a call')}</div>`
export const points = list => `<ul class="points">${list.map(([lead, text, sign]) => `<li>${sign ? logo(sign, 18) : icon('tick', 16)}<span><b>${lead}</b> ${text}</span></li>`).join('')}</ul>`
export const jobs = (grounds, paint, cls, list, ask = null) => `<section class="part jobs ${cls}"><div class="wrap">${list.map(([title, text, chips, picture, said = []], i) => `<article class="job"><div><h2>${title}</h2><p class="lead">${text}</p>${said.length ? points(said) : ''}${chips.length ? `<ul class="chips">${chips.map(chip).join('')}</ul>` : ''}${ask && ask.at === i ? jobAsk(ask.line) : ''}</div>${paint(grounds[i], `<div class="shown">${picture()}</div>`)}</article>`).join('')}</div></section>`

export const REDDIT_LIFE = [
  ['The question', 'A buyer asks which tool to pick', 'A 10-person team asks r/smallbusiness which project tool to use. We look for questions like this across the communities your buyers read.', () => threadsWin(5), [
    ['Search terms.', 'Your category, your competitors’ names and the problems you solve.'],
    ['Buying intent.', 'Threads ranked by how close the person asking is to choosing.'],
    ['Community rules.', 'Read before anyone replies, so the reply is allowed.']
  ]],
  ['Your reply', 'Your company replies under its own name', /* round 4 A should-fix 3: the advice behind the reply */ 'Say who you represent, then ask whether the team needs to track billable hours. A useful question or tip earns more trust than a pitch.', () => threadWin({text: false}), [
    ['Written by people.', 'Our writers draft every reply, with no bots or automated posting.'],
    ['From your brand profile.', 'Readers see your company’s name beside the reply.'],
    ['Logged with a link.', 'You get a live link to every reply we publish.']
  ]],
  ['On Google', 'Does Google show the thread?', `Reddit threads often rank in Google for buying questions. Our <a href="${LINKS.home}">organic search agency</a> checks the Google results for the same question, so you know which replies keep being read.`, googleWin, [
    ['Ranking threads.', 'Which threads appear for the searches your buyers make.'],
    ['Your reply’s place.', 'Whether your reply is easy to find in the thread Google shows.'],
    ['Clicks to you.', 'Visits to your own pages from those searches, in Search Console.']
  ]],
  ['In AI answers', 'Which AI answers cite the thread?', 'AI&nbsp;Peekaboo shows which answers link to the thread and whether they name you. If an answer cites the thread but leaves you out, the reply may need more detail.', answerWin, [
    ['Five assistants.', 'ChatGPT, Gemini, Perplexity, Google AI Mode and AI Overviews.'],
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
  {id: 'reddit', name: growth.name, on: ['reddit'], price: growth.price, per: growth.per, line: 'For teams with SEO covered.', cta: 'Book a call', href: 'book',
    total: '$6,000 minimum over three months',
    has: ['Monthly posts and comments', 'Strategy and target subreddits', 'Profile setup and management', 'Weekly report and monthly review', 'A live link to each post', 'AI&nbsp;Peekaboo access']},
  {id: 'youtube', name: 'YouTube Growth', on: ['youtube'], price: '$2,000', per: 'a month', line: 'For products that demo well.', cta: 'Book a call', href: 'book',
    total: 'Scope agreed on a call',
    has: ['Tracking which videos AI cites', 'Topics your category is missing', 'Video plans for buyer questions', 'Help making each video', 'Titles and chapters AI can read', 'AI&nbsp;Peekaboo access']},
  {id: 'search', name: search.name, on: ['reddit', 'youtube', 'google', 'chatgpt'], price: search.price, per: search.per, line: 'For teams that want SEO too.', cta: 'Book a call', href: 'book', best: true,
    total: '$15,000 minimum over three months',
    has: ['The full Reddit Growth plan', '8 fact-checked articles a month', 'Technical SEO audit and fixes', 'AI crawler tracking', 'Link outreach, placements extra', /* Slack comes with every plan since 30 Dec 2026, so this card names its content plan, a row of the comparison */ 'Monthly content plan']},
  {id: 'custom', name: custom.name, on: ['reddit', 'youtube', 'google'], price: `<a href="${LINKS.book}">Book a call</a>`, per: '', line: 'For PR, analytics and more.', cta: 'Book a call', href: 'book',
    has: ['Unlimited subreddits and posts', 'Digital PR mentions', 'Content marketing and SEO', 'Priority support', 'Custom analytics integration', 'Dedicated account manager']}
]
export const CUSTOM = custom
const band = on => `<div class="band">${on.map(id => `<span class="p-${id}">${logo(PLATFORMS[id][1], 24, PLATFORMS[id][0])}</span>`).join('')}</div>`
const pack = (p, h = 'h3') => `<article class="package${p.best ? ' best' : ''}">${band(p.on)}<div class="package-body"><${h}>${p.name}</${h}><p class="line">${p.line}</p>${price(p)}${p.total ? `<p class="total">${p.total}</p>` : '<p class="total" aria-hidden="true"></p>'}${has(p)}</div></article>`
export const TERMS = 'Reddit Growth is $2,000 a month. AI Search Optimization, at $5,000 a month, includes Reddit Growth, eight fact-checked articles, technical SEO, editorial outreach and AI visibility tracking. Placement fees are extra. Both plans require a three-month commitment.'
const ladder = first => [...WEAVE_LADDER.filter(p => p.id === first), ...WEAVE_LADDER.filter(p => p.id !== first)]
export const plans = (first = 'reddit', h = 'h3') => `<div class="ladder" data-shared="plans">${ladder(first).map(p => pack(p, h)).join('')}</div>
  <div class="actions middle">${button('Book a call')}</div>`
export const pricing = (cls = '', title = 'Reddit marketing pricing', lead = TERMS, first = 'reddit') => `<section class="part ${cls}" id="pricing"><div class="wrap">${title ? heading(title, lead) : ''}${plans(first)}</div></section>`
