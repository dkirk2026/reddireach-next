import {EXAMPLE_VIDEOS, INDEX, LINKS, MODELS, YOUTUBE} from './facts.mjs'
import {actions, button, heading, indexNote, industryPick, percent, serviceSign} from './parts.mjs'
import {ABOUT, AI_FAQS, ALL_SERVICES, PLATFORMS} from './platforms.mjs'
import {SOURCES} from './sources.mjs'
import {ALL_SOURCES, answerWin, askedTable, icon, logo, pageWin, threadWin, videoWin} from './windows.mjs'

export const THIRD = {round: 3, services: ALL_SERVICES, about: ABOUT, example: EXAMPLE_VIDEOS}

const CARDS = [
  ['reddit', 'Be in the thread', () => threadWin({text: false, replies: ['yours']})],
  ['youtube', 'Be in the video', videoWin],
  ['google', 'Be on the page', () => pageWin(2)],
  ['chatgpt', 'Be in the answer', () => answerWin({from: ALL_SOURCES})]
]
export const fourCards = () => `<div class="wrap four">${CARDS.map(([id, title, picture]) => `<article class="card p-${id}"><p class="with">${logo(PLATFORMS[id][1], 22)}<b>${PLATFORMS[id][0]}</b></p><h2>${title}</h2>${picture()}</article>`).join('')}</div>`

export const cite = (key, withDate = true) => {
  const s = SOURCES[key]
  return `<a class="cite" href="${s.href}">${logo(s.logo, 16)}<span>${withDate ? `${s.name}, ${s.when}` : s.name}</span></a>`
}

const COLUMNS = ['chatgpt', 'google', 'youtube', 'reddit']
const COVER = {geo: [1, 1, 1, 1], reddit: [1, 1, 0, 1], youtube: [1, 1, 1, 0], seo: [1, 1, 0, 0], links: [1, 1, 0, 0], ads: [0, 0, 0, 1]}
const tick = (on, i) => on ? `<i class="p-${COLUMNS[i]}">${icon('tick', 18)}</i><span class="sr">${PLATFORMS[COLUMNS[i]][0]}</span>` : ''
export const cover = (lead = 'Most agencies run one channel. AI reads across all of them before it names anyone.') => `${heading('One team for every place AI looks', lead)}
  <div class="cover-box"><table class="cover"><thead><tr><th>What we do</th>${COLUMNS.map(id => `<th><i class="p-${id}">${logo(PLATFORMS[id][1], 26)}</i>${PLATFORMS[id][0]}</th>`).join('')}</tr></thead><tbody>${ALL_SERVICES.map(s => `<tr><th><a href="${LINKS[s.id]}">${serviceSign(s, 24)}<span><b>${s.name}</b><small>${s.line}</small></span></a></th>${COVER[s.id].map((on, i) => `<td>${tick(on, i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

export const asked = (title = 'First we ask AI what your buyers ask', lead = 'You see which assistants name you, which ones don’t, and who they name instead.') => `${heading(title, lead)}<div class="asked-box">${askedTable()}</div>`

const share = (site, m, v) => `<div class="share" data-model="${m}" data-site="${site}" style="--v:${v}"><span class="with">${logo(PLATFORMS[site][1], 17)}${PLATFORMS[site][0]}</span><b data-v>${percent(v)}</b><span class="track"><i class="p-${site}"></i></span></div>`
export const favorites = (industry, lead = 'Share of answers that cite Reddit and YouTube in your industry.') => {
  const reddit = INDEX.industries.find(i => i.id === industry), video = YOUTUBE.industries.find(i => i.id === industry)
  return `<div data-industry="${industry}"><div class="split">${heading('Every assistant has its favorites', lead)}${industryPick(industry, 'Industry')}</div>
  <div class="fans">${Object.entries(MODELS).map(([m, [name, file]]) => `<article><p class="with">${logo(file, 24)}<b>${name}</b></p>${share('reddit', m, reddit.by[m])}${share('youtube', m, video.by[m])}</article>`).join('')}</div>${indexNote()}</div>`
}

const CHIPS = ['reddit', 'youtube', 'google', 'chatgpt']
export const ending = (lead, ask = 'Who should I buy from?') => `<section class="ending"><div class="wrap"><div class="last"><p class="bubble">${ask}</p><h2>Let’s make sure AI has heard of you</h2><p class="lead">${lead}</p>${actions(null)}
  <div class="chips">${CHIPS.map(id => `<span class="p-${id}">${logo(PLATFORMS[id][1], 24)}</span>`).join('')}</div></div></div></section>`

export const marks = (on, size = 22) => `<span class="marks">${on.map(id => logo(PLATFORMS[id][1], size, PLATFORMS[id][0])).join('')}</span>`
export const price = p => `<p class="price${p.price.startsWith('$') ? '' : ' words'}"><b>${p.price}</b>${p.per ? ` ${p.per}` : ''}</p>`
export const has = p => `<ul class="has">${p.has.map(t => `<li>${icon('tick', 17)}<span>${t}</span></li>`).join('')}</ul>`
export const buy = p => button(p.cta, LINKS[p.href], p.best ? 'main' : 'line')

export const FAQS3 = [AI_FAQS[0], ['What changes when AI agents do the shopping?', 'An agent reads the threads, videos and pages a person would, all at once. If your name is missing there, it’s missing from the choice. We make sure it isn’t, and that your own pages are easy for an agent to read.'], ...AI_FAQS.slice(1)]
