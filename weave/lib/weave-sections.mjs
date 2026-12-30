import {LINKS} from './facts.mjs'
import {heading, serviceSign} from './parts.mjs'
import {silk} from './round4.mjs'
import {postWin, videoWin} from './weave-windows.mjs'
import {icon, logo, sources, you} from './windows.mjs'
import {WEAVE_SERVICES} from './weave-blocks.mjs'
import {ROUTES} from './routes.mjs'
import {PLACE_ORDER, PLACE_SERVICES, SHIFT, TOOLS_USED} from './sections-copy.mjs'

const MARKED = [['Reddit', 'reddit.svg'], ['YouTube', 'youtube.svg'], ['Slack', 'slack.svg']]
export const named = (title, size = 40) => { const on = MARKED.filter(([name]) => title.includes(name)); return on.length ? `<span class="titled">${on.map(([, file]) => logo(file, size)).join('')}<span>${title}</span></span>` : title }

const card = ([name, text, date]) => `<article class="card-text">${date ? `<small class="case-date">${date}</small>` : ''}<h3>${named(name, 22)}</h3><p>${text}</p></article>`
export const cards = ({title, lead = '', list}, cls = '', id = '') => `<section class="part ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">${heading(named(title), lead)}<div class="cards${list.length === 4 ? ' four' : ''}">${list.map(card).join('')}</div></div></section>`

const A = 'fill="none" stroke="currentColor"'
const SIGNS = {
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 8-10 6 6 0 0 1 5 5 22 22 0 0 1-10 8z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M8 21h8M12 17v4"/><path d="M7 4H5v2a3 3 0 0 0 2 2.83M17 4h2v2a3 3 0 0 1-2 2.83"/>',
  store: '<path d="m3 9 1.5-5h15L21 9"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9 20v-6h6v6"/>'
}
const sign = name => `<span class="who-sign"><svg class="icon" width="22" height="22" viewBox="0 0 24 24" ${A} aria-hidden="true">${SIGNS[name]}</svg></span>`
export const who = ({title, list}) => `<section class="part who"><div class="wrap">${heading(named(title))}<div class="cards">${list.map(([icon, name, text]) => `<article class="card-text"><h3 class="with">${sign(icon)}<span>${name}</span></h3><p>${text}</p></article>`).join('')}</div></div></section>`

const place = id => {
  const [name, text] = PLACE_SERVICES[id]
  return `<article class="place">${serviceSign(WEAVE_SERVICES.find(s => s.id === id), 24)}<div class="place-words"><h3><a href="${LINKS[id]}">${name}</a></h3><p class="place-text">${text}</p></div>${icon('arrow', 18)}</article>`
}
export const places = (ids, {title, lead = '', cls = ''}) => ids.length ? `<section class="part places${cls ? ' ' + cls : ''}"><div class="wrap">${heading(title, lead)}<div class="place-list" data-shared="services">${ids.map(place).join('')}</div></div></section>` : ''
export const unlinked = (html, ids = PLACE_ORDER) => ids.filter(id => !html.includes(`href="${LINKS[id]}"`) && !html.includes(`href="${ROUTES[id]}"`))

export const kit = () => `<section class="part kit"><div class="wrap">${heading('The tools we use')}<ul class="tools" data-shared="tools">${TOOLS_USED.map(([file, name, text]) => `<li>${logo(file, 34)}<div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ul></div></section>`

const TURN = 4500
const said = text => text.replace('YourBrand', you)
const serp = () => `<div class="win google results serp"><div class="find">${logo('google.svg', 22, 'Google')}<span>${SHIFT.query}</span>${icon('search', 18)}</div>
  ${SHIFT.ads.map(([title, by]) => `<div class="pad result"><p class="with"><span class="ad-tag">Ad</span><b>${by}</b></p><p class="h4">${title}</p></div>`).join('')}
  ${SHIFT.results.map(([title, by]) => `<div class="pad result"><p class="with"><span class="globe">${icon('link', 13)}</span><b>${by}</b></p><p class="h4">${title}</p></div>`).join('')}</div>`
const FROM = [['reddit.svg', 'r/agency'], ['youtube.svg', 'YouTube']]
const FRAMES = [
  ['ChatGPT', 'chatgpt.svg', 'graphite', () => `<div class="win answer"><div class="win-top">${logo('chatgpt.svg')}<b>ChatGPT</b><span>Example</span></div><div class="pad"><p class="bubble">${SHIFT.asked}</p><p class="says">${said(SHIFT.answer)}</p>${sources(FROM)}</div></div>`],
  ['AI Overviews', 'google.svg', 'azure', () => `<div class="win google"><div class="find">${logo('google.svg', 22, 'Google')}<span>${SHIFT.query}</span>${icon('search', 18)}</div><div class="pad"><p class="over">${icon('spark', 17)}<b>AI Overview</b><span class="ex">Example</span></p><p class="says">${SHIFT.overview}</p>${sources(FROM)}</div></div>`],
  ['Reddit', 'reddit.svg', 'flare', () => postWin({...SHIFT.post, replies: [{when: '2 hr. ago', text: SHIFT.post.reply}]})],
  ['YouTube', 'youtube.svg', 'ruby', () => videoWin(SHIFT.video)]
]
const tag = ([year, text]) => `<p class="shift-tag"><b>${year}</b><span>${text}</span></p>`
export const shift = () => `<section class="part shift"><div class="wrap">${heading(SHIFT.title, SHIFT.lead, 'middle')}<div class="shift-grid">
  <div class="shift-col">${tag(SHIFT.before)}${silk('silver', `<div class="shift-stack">${serp()}</div>`, 'shift-ground')}</div>
  <div class="shift-col" data-tabs data-turn="${TURN}"><div class="shift-head">${tag(SHIFT.after)}<div class="shift-tabs" role="tablist" aria-label="${SHIFT.after[1]}">${FRAMES.map(([name, file, ground], i) => `<button type="button" role="tab" id="sh${i}" aria-controls="shv${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-ground="${ground}">${logo(file, 16)}${name}</button>`).join('')}</div></div>
  ${silk(FRAMES[0][2], `<div class="shift-stack">${FRAMES.map(([, , , view], i) => `<div class="shift-view${i ? '' : ' on'}" role="tabpanel" id="shv${i}" aria-labelledby="sh${i}" data-panel="${i}">${view()}</div>`).join('')}</div>`, 'shift-ground')}</div>
</div></div></section>`
