import {LOOK_SCRIPTS, Share} from './data.mjs'
import {CLIENTS, EXAMPLE, FAQS, INDEX, INDEX_NOTE, LINKS, MODELS, PARTNER, PLANS, SERVICES} from './facts.mjs'
import {icon, logo} from './windows.mjs'

export const {percent, topIn, leaders, ends, heat, lit} = Share
export const button = (label, href = LINKS.book, cls = 'main') => `<a class="button ${cls}" href="${href}">${label}</a>`
export const actions = (second = ['See how it works', '#how']) => `<div class="actions">${button('Book a call')}${second ? button(second[0], second[1], 'line') : ''}</div>`
export const heading = (title, lead = '', cls = '') => `<div class="heading ${cls}"><h2>${title}</h2>${lead && `<p class="lead">${lead}</p>`}</div>`
export const ground = (name, inside, cls = '') => `<div class="ground ${name} ${cls}">${inside}</div>`
export const serviceSign = (s, size = 22) => `<span class="sign-icon">${s.sign ? logo(s.sign, size) : icon('link', size)}</span>`
export const wordmark = '<img class="mark" src="../assets/logos/mark.png" alt="" width="34" height="34"><img class="word" src="../assets/logos/word.png" alt="ReddiReach" width="128" height="15">'

export const header = (services = SERVICES) => `<header class="top"><div class="wrap"><a class="brand" href="${LINKS.home}">${wordmark}</a>
  <nav class="menu" aria-label="Main"><details class="fly"><summary>Services${icon('down', 14)}</summary><div>${services.map(s => `<a href="${LINKS[s.id]}">${serviceSign(s)}<span><b>${s.name}</b><small>${s.line}</small></span></a>`).join('')}</div></details><a href="#pricing">Pricing</a><a href="${LINKS.about}">About</a><a href="${LINKS.blog}">Blog</a><a href="${LINKS.checklist}">GEO checklist</a></nav>
  ${button('Book a call')}<details class="burger"><summary aria-label="Menu">${icon('menu', 24)}</summary><div>${[...services.map(s => [s.name, LINKS[s.id]]), ['Pricing', '#pricing'], ['About', LINKS.about], ['Blog', LINKS.blog]].map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</div></details></div></header>`
export const proof = () => `<p class="proof"><span>${logo('reddit.svg', 20)}Official Reddit Partner</span><a href="${LINKS.upwork}"><img src="../assets/logos/upwork.svg" alt="Upwork" width="66" height="33">100% success rate</a></p>`
export const clients = () => `<section class="clients"><div class="wrap"><p><b>500+ companies served since 2018.</b> Most work is under NDA. These four agreed to be named.</p><ul>${CLIENTS.map(([name, file, high]) => `<li><img src="../assets/clients/${file}" alt="${name}" style="height:${high}px"></li>`).join('')}</ul></div></section>`
export const partnerList = () => `<ul class="partner">${PARTNER.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>`
export const indexNote = () => `<a class="source" href="${LINKS.index}">${logo('eyes.png', 18)}<span>AI Visibility Index: ${INDEX_NOTE}</span></a>`
export const industryPick = (id, name) => `<div class="pick" data-pick><button type="button" aria-haspopup="listbox" aria-expanded="false"><span data-pick-name>${INDEX.industries.find(i => i.id === id).name}</span>${icon('down', 16)}</button><ul role="listbox" aria-label="${name}" hidden>${INDEX.industries.map(i => `<li role="option" tabindex="-1" data-id="${i.id}" aria-selected="${i.id === id}"><span>${i.name}</span><small>${percent(i.all)}</small></li>`).join('')}</ul></div>`
export const modelName = id => `<span class="with">${logo(MODELS[id][1], 20)}<b>${MODELS[id][0]}</b></span>`
export const plans = (title = 'Two plans, and room to grow', note = '') => `<section class="part prices" id="pricing"><div class="wrap">${heading(title, 'Three months to start. Every plan includes a senior team and an AI Peekaboo subscription.')}
  <div class="plans">${PLANS.map(p => `<article class="plan${p.best ? ' best' : ''}"><h3>${p.name}</h3><p class="line">${p.line}</p><p class="price"><b>${p.price}</b> ${p.per}</p>${button(p.cta, LINKS[p.href], p.best ? 'main' : 'line')}<ul>${p.has.map(t => `<li>${icon('tick', 17)}${t}</li>`).join('')}</ul></article>`).join('')}</div>${note && `<p class="plan-note">${note}</p>`}</div></section>`
export const faq = (title = 'Questions we hear first', list = FAQS) => `<section class="part faq" id="faq"><div class="wrap"><h2>${title}</h2><div>${list.map(([q, a]) => `<details><summary>${q}${icon('plus', 18)}</summary><p>${a}</p></details>`).join('')}</div></div></section>`
const columns = services => [['Services', services.map(s => [s.name, s.id])], ['Company', [['About', 'about'], ['Pricing', 'pricing'], ['Blog', 'blog'], ['GEO checklist', 'checklist']]], ['Legal', [['Privacy', 'privacy'], ['Terms', 'terms'], ['Cookies', 'cookies']]]]
const ABOUT = 'The Reddit marketing agency for brands that want to be recommended by people and by AI.'
export const footer = (services = SERVICES, about = ABOUT, example = EXAMPLE) => `<footer class="foot"><div class="wrap"><div class="foot-top"><div><a class="brand" href="${LINKS.home}">${wordmark}</a><p>${about}</p></div>${columns(services).map(([name, list]) => `<div><h4>${name}</h4><ul>${list.map(([label, key]) => `<li><a href="${LINKS[key]}">${label}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <div class="foot-end"><span>© 2026 ReddiReach</span><span>${example}</span><a href="${LINKS.linkedin}">${logo('linkedin.png', 18)}LinkedIn</a></div></div></footer>`
export const hasScript = id => LOOK_SCRIPTS.includes(id)
