import {CLIENTS, LINKS} from './facts.mjs'
import {button, heading, serviceSign} from './parts.mjs'
import {base, figureList, opening} from './site-kit.mjs'
import {WEAVE_SERVICES, actions, ask, caseRows, points as ticks} from './weave-blocks.mjs'
import {silk} from './round4.mjs'
import {PLACE_SERVICES} from './sections-copy.mjs'
import {ROUTES} from './routes.mjs'
import {icon, listWin, logo} from './windows.mjs'
import {drawn} from './weave-help.mjs'
import {workflowResults} from './workflow-results.mjs'
import {STUDIES, RESULTS, points} from './case-copy.mjs'

const mark = (what, size = 20) => /\.(svg|png)$/.test(what) ? logo(what, size) : drawn(what, size)

const LOGO_SHAPE = {'protoface.png': [898, 191], 'confluence-retreats.png': [300, 90], 'knew-health.svg': [230, 34]}
const clientLogo = name => {
  const [, file, high] = CLIENTS.find(([n]) => n === name), h = Math.round(high * 1.25), [w0, h0] = LOGO_SHAPE[file]
  return `<img class="case-logo" src="../assets/clients/${file}" alt="${name}" width="${Math.round(h * w0 / h0)}" height="${h}" style="height:${h}px">`
}

const together = text => text.replace(/up from (\S+)$/, 'up&nbsp;from&nbsp;$1')
const glance = (label, list) => `<aside class="case-glance" aria-label="Results"><p class="case-glance-label">${label}</p><ul>${list.map(([marks, figure, text]) => `<li><p class="case-figure">${figure}</p><p class="case-label"><span class="marks">${marks.map(file => logo(file, 18)).join('')}</span>${together(text)}</p></li>`).join('')}</ul></aside>`
const serviceLink = id => `<span class="with">${serviceSign(WEAVE_SERVICES.find(s => s.id === id), 18)}<a href="${LINKS[id]}">${PLACE_SERVICES[id][0]}</a></span>`
const backToCases = `<a class="back with" href="${LINKS.cases}">${icon('back', 16)}All case studies</a>`

const hero = c => `<section class="hero case-hero">
  <div class="wrap case-open">
    <div class="case-words">
      ${backToCases}
      <p class="case-client">${clientLogo(c.client)}</p>
      <h1>${c.head.replace(/\d+ (?:sign-ups|weeks)\b/g, '<span class="case-amount">$&</span>')}</h1>
      <p class="lead">${c.lead}</p>
      ${actions(['See the results', '#results'])}
    </div>
    ${glance(c.glance, c.top)}
  </div>
</section>
<section class="case-snapshot"><div class="wrap">
  <div class="case-used"><strong>Services</strong>${c.services.map(serviceLink).join('')}</div>
  <div class="case-brief">
    ${heading('The challenge', c.challenge)}
    ${heading('The approach', c.approach)}
  </div>
</div></section>`

const window = ({title, sign = 'eyes.png', note = '', rows}) => listWin({sign: logo(sign, 20), title, note, list: rows.map(([m, what, under, state]) => [mark(m), what, under, state])})
const live = ([file, alt, caption]) => `<figure class="case-shot"><img src="../assets/cases/${file}" alt="${alt}" width="1100" height="733" loading="lazy"><figcaption>${caption}</figcaption></figure>`
const source = ([url, text, file]) => `<p class="case-link">${logo(file, 20)}<a href="${url}" rel="noopener">${text}</a>${icon('arrow', 16)}</p>`

function videoRow(w) {
  const links = w.videos.map(video => `<a class="case-video" href="${video.url}" rel="noopener">
    <img src="../assets/cases/${video.file}" alt="" width="720" height="404" loading="lazy">
    <span>${logo('youtube.svg', 22)}<b>${video.title}</b><small>${video.duration}</small></span>
  </a>`)
  return `<article class="case-channel">
    <div class="heading"><h3>${w.title}</h3><p class="lead">${w.lead}</p></div>
    <div class="case-videos">${links.join('')}</div>${source(w.link)}
  </article>`
}

function piece(w) {
  if (w.videos) return videoRow(w)
  const proof = w.shot ? live(w.shot) : window(w.win)
  return `<article class="job"><div><h3>${w.title}</h3><p class="lead">${w.lead}</p>${ticks(w.points)}${w.link ? source(w.link) : ''}</div>${silk(w.ground, `<div class="shown">${proof}</div>`)}</article>`
}
const work = list => `<section class="part jobs case-work" id="approach" aria-label="Campaign work"><div class="wrap">${list.map(piece).join('')}</div></section>`

const MARKS = {ai: ['chatgpt.svg', 'gemini.svg', 'perplexity.svg'].map(file => logo(file, 20)).join(''), google: logo('google.svg', 20), reddit: logo('reddit.svg', 20), links: icon('link', 20)}
const group = ([m, label, list]) => `<div class="case-group"><h3 class="with"><span class="marks">${MARKS[m]}</span><span>${label}</span></h3>${figureList(list)}</div>`
const sub = (title, lead, body, marks = '') => `<div class="case-sub"><div class="heading"><h3${marks ? ' class="with"' : ''}>${marks ? `<span class="marks">${marks}</span><span>${title}</span>` : title}</h3>${lead ? `<p class="lead">${lead}</p>` : ''}</div>${body}</div>`

function results(c) {
  const {client, period, measured} = c.snapshot
  const sources = measured.map(([file, name]) => `<span class="with">${logo(file, 18)}${name}</span>`).join('')
  const detail = c.results.breakdown ? workflowResults(c.results) : `${google(c.google)}
    ${c.results.groups.map(group).join('')}
    <details class="case-detail"><summary>See the breakdown by AI platform and source ${icon('down', 18)}</summary>
      ${assistants(c.assistants)}${c.results.searchNote ? `<p class="case-method">${c.results.searchNote}</p>` : ''}
      ${cited(c.cited)}
    </details>`
  return `<section class="part case-results" id="results"><div class="wrap">
    ${heading(c.results.title, c.results.lead)}
    ${detail}
    <div class="case-measure"><span>${client} · ${period}</span><div>${sources}</div></div>
  </div></section>`
}

export const barWidth = (value, top) => (value / top * 100).toFixed(1) + '%'
const share = n => n.toFixed(1) + '%'
const bars = (before, after, high) => `<td class="case-bars${after < before ? ' fall' : ''}" aria-hidden="true"><span style="--from:${barWidth(before, high)};--to:${barWidth(after, high)}"><i></i><i></i></span></td>`
const row = (high, sign, name, before, after, cls = '') => `<tr${cls}><th scope="row">${sign ? `<span class="with">${logo(sign, 18)}<span>${name}</span></span>` : name}</th><td>${share(before)}</td><td>${share(after)}</td>${bars(before, after, high)}<td${after < before ? ' class="fall"' : ''}>${points(before, after)}</td></tr>`
const assistants = ({title, lead, before, after, rows, total}) => {
  const high = Math.max(...[...rows, ['', ...total]].flatMap(r => [r[2], r[3]]))
  return sub(title, lead, `<div class="table-box"><table class="compare case-table"><thead><tr><th scope="col" class="corner">AI assistant</th><th scope="col">${before}</th><th scope="col">${after}</th><th scope="col" class="case-key"><span><i></i>Before</span><span><i></i>After</span></th><th scope="col">Change</th></tr></thead><tbody>${rows.map(r => row(high, ...r)).join('')}${row(high, '', ...total, ' class="total"')}</tbody></table></div>`)
}

const cited = ({title, lead, rows}) => sub(title, lead, `<div class="table-box"><table class="compare case-table cited"><thead><tr><th scope="col" class="corner">Page</th><th scope="col">Live since</th><th scope="col">AI citations</th></tr></thead><tbody>${rows.map(([file, page, since, count]) => `<tr><th scope="row"><span class="with">${logo(file, 18)}<span>${page}</span></span></th><td>${since}</td><td>${count}</td></tr>`).join('')}</tbody></table></div>`)

const google = ({title, lead, rows}) => sub(title, lead, `<div class="table-box" data-shared="google-table"><table class="compare case-table google"><thead><tr><th scope="col" class="corner">Search on Google</th><th scope="col">Where it showed</th><th scope="col" class="seen">Seen in</th></tr></thead><tbody>${rows.map(([search, where, seen]) => `<tr><th scope="row">“${search}”</th><td><span class="with">${logo('google.svg', 18)}<span>${where}</span></span></td><td>${seen.replace(/ /g, '&nbsp;')}</td></tr>`).join('')}</tbody></table></div><p class="case-method">US desktop searches on 29 Dec 2026 via DataForSEO. Counts show appearances out of completed checks for each result type.</p>`, MARKS.reddit + MARKS.google)

const more = c => caseRows('More case studies', RESULTS.filter(r => r.id !== c.id))

const casePage = c => ({
  ...base({
    ...c,
    kind: 'case',
    finale: [c.finale[0], c.finale[1], [['Book a strategy call', LINKS.book, 'main'], ['See plans starting at $2,000/mo', LINKS.pricing, 'line'], ['Free AI visibility audit', LINKS.freeAudit, 'line']]]
  }),
  sections: () => [
    hero(c),
    work(c.work),
    results(c),
    ask(c.ask, ['See plans from $2,000/mo', LINKS.pricing]),
    more(c)
  ].join('\n')
})

export const casesIndexPage = () => ({
  ...base({
    file: ROUTES.cases.replace('.html', ''),
    kind: 'cases',
    name: 'Case studies',
    title: 'Reddit & AI Search Case Studies | ReddiReach',
    meta: 'Verified Reddit marketing and AI search case studies: Confluence Retreats (44% AI answers), Knew Health (19% AI Overviews), and Protoface (975 sign-ups).',
    head: 'Verified Reddit & AI search case studies',
    lead: 'Measured client outcomes across Reddit discussions, brand subreddits, YouTube member stories, editorial guides, and AI answers tracked in AI Peekaboo.',
    spokes: STUDIES.map(c => [c.name, ROUTES[c.id]]),
    finale: ['Want measurable AI answer and Reddit growth for your brand?', 'Run a free AI visibility audit or compare our plans starting at $2,000 a month.', [['Book a strategy call', LINKS.book, 'main'], ['Free AI visibility audit', LINKS.freeAudit, 'line'], ['See plans from $2,000/mo', LINKS.pricing, 'line']]]
  }),
  sections: () => [
    `<section class="hero">${opening({mark: logo('eyes.png', 20), name: 'Verified results', head: 'Verified Reddit & AI search case studies', lead: 'Measured outcomes across Reddit, YouTube, Google, and AI answers with exact reporting windows and data sources.'}, actions(['Free AI visibility audit', LINKS.freeAudit]))}</section>`,
    `<section class="part case-hub"><div class="wrap"><div class="case-hub-grid">${STUDIES.map(c => `<article class="case-hub-card">
      <div class="case-hub-top"><span class="case-card-client"><img src="../assets/clients/${c.mark}" alt="" width="26" height="26"><b>${c.client}</b></span><span class="case-period">${c.snapshot.period}</span></div>
      <h2><a href="${LINKS[c.id]}">${c.head}</a></h2>
      <p class="case-hub-lead">${c.lead}</p>
      <ul class="case-hub-stats">${(c.id === 'protoface' ? [[['ga.svg'], '975', 'sign-ups in under 10 weeks'], c.top[1], c.top[2]] : c.top).map(([marks, fig, label]) => `<li><b>${fig}</b><span><span class="marks">${marks.map(m => logo(m, 16)).join('')}</span>${label}</span></li>`).join('')}</ul>
      <div class="case-hub-foot"><div class="case-hub-services">${c.services.slice(0, 4).map(id => `<span class="case-chip">${PLACE_SERVICES[id][0]}</span>`).join('')}</div><a class="go" href="${LINKS[c.id]}">Read case study${icon('arrow', 16)}</a></div>
    </article>`).join('')}</div></div></section>`,
    `<section class="part wash"><div class="wrap">${heading('Outcomes at a glance', 'Every metric below reflects the exact reporting window documented inside each case study.')}<div class="table-box"><table class="compare case-summary-table"><thead><tr><th scope="col" class="corner">Client</th><th scope="col">Category</th><th scope="col">Headline outcome</th><th scope="col">Window</th></tr></thead><tbody>${STUDIES.map(c => `<tr><th scope="row"><span class="with"><img class="logo" src="../assets/clients/${c.mark}" alt="" width="20" height="20"><a href="${LINKS[c.id]}"><b>${c.client}</b></a></span></th><td>${c.snapshot.client}</td><td>${c.menu}</td><td>${c.snapshot.period}</td></tr>`).join('')}</tbody></table></div></div></section>`,
    ask('Ready to see what AI answers cite for your category today?', ['See plans from $2,000/mo', LINKS.pricing])
  ].join('\n')
})

export const CASES = [casesIndexPage(), ...STUDIES.map(casePage)]
