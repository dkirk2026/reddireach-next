import {LINKS} from './facts.mjs'
import {PLATFORMS} from './platforms.mjs'
import {button, faq, heading} from './parts.mjs'
import {saying, silk} from './round4.mjs'
import {REDDIT_LIFE, WEAVE_LADDER, actions, ask, caseRows, clients, jobs, journey, plans, pricing, proof, steps} from './weave-blocks.mjs'
import {RESULTS} from './case-copy.mjs'
import {helps} from './weave-help.mjs'
import {readingPages} from './reading.mjs'
import {POSTS} from './blog.mjs'
import {ROUTES, authorFile} from './routes.mjs'
import {WAYS} from './reading-copy.mjs'
import {ABOUT, PRICING, SERVICES, TEAM} from './site-copy.mjs'
import {REPUTATION, SAAS, SUBREDDITS} from './more-copy.mjs'
import {CASES} from './cases.mjs'
import {MORE_PAGES} from './more-pages.mjs'
import {base, figureList, named, opening} from './site-kit.mjs'
import {assistantStrips, indexNote} from './weave-parts.mjs'
import {method} from './weave-method.mjs'
import {cards, kit, places, unlinked, who} from './weave-sections.mjs'
import {APPROACH, DIFFERENT_ABOUT, FIGURES, PLACES_ALL, PLACES_MORE, VALUES, WHO, WHY_ABOUT} from './sections-copy.mjs'
import {icon, logo} from './weave-windows.mjs'

export {ROUTES}
export {localise, render} from './render.mjs'

const AGENCY = `<span class="marks" role="img" aria-label="Reddit, YouTube, Google and ChatGPT">${['reddit', 'youtube', 'google', 'chatgpt'].map(id => logo(PLATFORMS[id][1], 18)).join('')}</span>`
const stage = c => `<section class="hero">${opening({...c, mark: AGENCY, name: 'Reddit &amp; AI search agency'}, actions(c.pricing ? ['See pricing', '#pricing'] : ['Free AI audit', LINKS.freeAudit]) + proof(c.evidence))}${helps(c.helps, c.tone)}</section>`

const figures = ({title, list, index, lead, words, after, cls = '', shared = ''}) => `<section class="part wash${cls ? ' ' + cls : ''}"><div class="wrap">${heading(named(title), lead)}${list.length ? figureList(list, words, shared) : ''}${after ? `<p class="lead after-figures">${after}</p>` : ''}${index ? indexNote() : ''}</div></section>`

const PARTS = {
  stage, clients: c => clients(c.clientsLine ?? ''),
  strips: c => c.strips || c.industry ? assistantStrips(c.stripsTitle, c.industry, c.stripsLead, !c.figures?.index) : '',
  jobs: c => c.jobs ? jobs(c.grounds, silk, 'service', c.jobs) : '',
  method: c => c.method ? method(c.method) : '',
  how: c => c.life ? journey({title: c.life, list: REDDIT_LIFE.slice(0, c.lifeStops || REDDIT_LIFE.length), id: c.method ? 'life' : 'how'}) : c.how ? steps(c.how) : '',
  figures: c => c.figures ? figures(c.figures) : '',
  pricing: c => c.pricing ? pricing('', c.pricing[0], c.pricing[1], c.planFirst) : c.ask ? ask(c.ask, ['See pricing', LINKS.pricing]) : '',
  faq: c => faq(c.faq, c.faqs),
  cta: c => c.cta ? ask(c.cta, ['Free AI audit', LINKS.freeAudit]) : '',
  who: c => WHO[c.id] ? who(WHO[c.id]) : '',
  includes: c => FIGURES[c.id] ? figures(FIGURES[c.id]) : '',
  kit: () => kit(),
  cases: c => caseRows('Client results', RESULTS.filter(r => r.services.includes(c.id)))
}
const ORDER = ['stage', 'clients', 'jobs', 'method', 'how', 'figures', 'includes', 'who', 'strips', 'cases', 'pricing', 'kit', 'related', 'faq']

const service = c => ({
  ...base({...c, kind: 'service', faqs: c.faqs}), service: c.id,
  sections: () => {
    const order = c.order || ORDER, parts = order.map(name => name === 'related' ? '' : PARTS[name](c))
    parts[order.indexOf('related')] = places(unlinked(parts.join('')).filter(id => id !== c.id), PLACES_MORE)
    return [`<div class="tone" style="--hue:${c.hue};--line:${c.hue}">`, ...parts, '</div>'].join('\n')
  }
})

const MONTHLY = WEAVE_LADDER.filter(p => ['reddit', 'youtube', 'search'].includes(p.id))
const mark = (state, plan) => state === true ? `<td class="yes">${icon('tick', 18)}<span class="unseen">In ${plan}</span></td>`
  : state === false ? `<td class="no">${icon('minus', 18)}<span class="unseen">Not in ${plan}</span></td>`
  : `<td class="call">${state}<span class="unseen"> for ${plan}</span></td>`
const compare = () => `<section class="part wash"><div class="wrap">${heading(PRICING.compareTitle, PRICING.compareLead || '')}<div class="table-box"><table class="compare"><thead><tr><td class="corner"></td>${MONTHLY.map(l => `<th scope="col"><span class="col-marks">${l.on.map(id => logo(PLATFORMS[id][1], 16)).join('')}</span>${l.name}</th>`).join('')}</tr></thead><tbody>${PRICING.compare.map(([group, marks, rows]) => `<tr class="group"><th colspan="${MONTHLY.length + 1}" scope="colgroup"><span class="with">${marks.join('')}<b>${group}</b></span></th></tr>${rows.map(([what, states]) => `<tr><th scope="row">${what}</th>${MONTHLY.map((l, i) => mark(states[i], l.name)).join('')}</tr>`).join('')}`).join('')}</tbody></table></div>
  </div></section>${ask(PRICING.nudge, ['Free AI audit', LINKS.freeAudit])}`

const pricingPage = () => ({
  ...base({...PRICING, file: 'weave-pricing', kind: 'pricing', faqs: PRICING.faqs}),
  sections: () => {
    const parts = [
      `<section class="hero" id="pricing">${opening(PRICING)}<div class="wrap hero-plans">${plans('reddit', 'h2')}</div></section>`,
      compare(),
      cards(PRICING.includes, '', 'includes'),
      caseRows('Verified client results', RESULTS),
      cards(APPROACH, 'approach'),
      kit()
    ]
    const questions = faq('Your questions about Reddit marketing pricing', PRICING.faqs)
    return [...parts, places(unlinked(parts.join('') + questions), PLACES_ALL), questions].join('\n')
  }
})

const person = (t, level = 'h3') => `<article class="person">${silk(WAYS[t.page], `<img class="portrait" src="../assets/team/${t.photo}" alt="${t.name}" width="150" height="150">`, 'face-ground')}<div class="person-text"><${level}><a href="${authorFile(t.page)}">${t.name}</a></${level}><p class="role">${t.role.replace('&', '&amp;')}</p><p class="bio">${t.bio}</p><p class="person-links"><a class="with" href="${t.linkedin}">${logo('linkedin.png', 18)}${t.name} on LinkedIn</a></p></div></article>`
const aboutPage = () => ({
  ...base({...ABOUT, file: 'weave-about', kind: 'about', faqs: ABOUT.faqs, spokes: TEAM.map(t => [t.name, authorFile(t.page)])}),
  sections: () => {
    const parts = [
      `<section class="hero">${opening(ABOUT, actions(['Free AI audit', LINKS.freeAudit]))}<div class="wrap"><h2 class="unseen">Leadership team</h2><div class="team team-hero" id="team">${TEAM.map(t => person(t, 'h3')).join('')}</div><p class="team-note">${ABOUT.teamLead}</p></div><div class="wrap opening team-figures">${figureList(ABOUT.figures)}</div></section>`,
      clients(ABOUT.clients),
      caseRows('Verified client results', RESULTS),
      saying('', WHY_ABOUT),
      cards(DIFFERENT_ABOUT, 'different'),
      cards(VALUES, 'values'),
      `<section class="part"><div class="wrap"><div class="actions middle"><p class="nudge-line">${ABOUT.ask}</p>${button('Book a call')}${button('Free AI audit', LINKS.freeAudit, 'line')}</div></div></section>`,
      kit()
    ]
    const questions = faq('Questions to ask before you hire ReddiReach', ABOUT.faqs)
    return [...parts, places(unlinked(parts.join('') + questions), PLACES_ALL), questions].join('\n')
  }
})

export const SITE = [...SERVICES.map(service), service(SAAS), service(REPUTATION), service(SUBREDDITS), pricingPage(), aboutPage(), ...CASES, ...readingPages(POSTS), ...MORE_PAGES]
