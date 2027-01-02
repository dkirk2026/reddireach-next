import {INDEX, INDEX_NOTE, LINKS, MODELS, YOUTUBE} from './facts.mjs'
import {button, heading, industryPick, percent} from './parts.mjs'
import {strips} from './round4.mjs'
import {logo} from './weave-windows.mjs'

export const ASSISTANT_GROUND = {chatgpt: 'p-chatgpt', gemini: 'p-gemini', perplexity: 'p-perplexity', claude: 'p-claude', aimode: 'p-aimode', aio: 'p-aio'}

const START = 'retail'
const industry = id => ({start: INDEX.industries.find(i => i.id === id), video: YOUTUBE.industries.find(i => i.id === id)})
const dots = (m, {start}) => `<div class="hundred" data-hundred="${m}" aria-hidden="true">${Array.from({length: 100}, (_, n) => `<i${n < Math.round(start.by[m]) ? ' class="on"' : ''}></i>`).join('')}</div>`
const assistant = at => ([m, [name, file]]) => { const {start, video} = at; return {ground: ASSISTANT_GROUND[m], name, sign: logo(file, 24), inside: `<div class="share-of"><p class="big" data-model="${m}" data-site="reddit"><b data-v>${percent(start.by[m])}</b></p><p>of ${name} answers about <span data-industry-name>${start.name.toLowerCase()}</span> cited Reddit.</p><p class="also" data-model="${m}" data-site="youtube"><span class="with">${logo('youtube.svg', 18)}YouTube</span><b data-v>${percent(video.by[m])}</b></p></div>${dots(m, at)}`} }

const five = id => Object.entries(MODELS).map(assistant(industry(id)))

export const indexNote = (linked = true) => `<p class="source" data-shared="index-source">${logo('eyes.png', 18)}<span>${linked ? `<a href="${LINKS.index}">AI Visibility Index</a>` : 'AI Visibility Index'}: ${INDEX_NOTE}</span></p>`
export const INDUSTRIES = INDEX.industries.length
export const assistantStrips = (title = 'How often AI answers cite Reddit and YouTube', id = START, lead = `Across ${INDUSTRIES} industries, the AI Visibility Index recorded how often each AI product linked to Reddit or YouTube. Pick an industry to compare the five products.`, linked = true) => `<section class="part wash" data-industry="${id}" data-strips><div class="wrap"><div class="split">${heading(title, lead)}<div class="pick-box">${industryPick(id, 'Industry, by answers citing Reddit')}<small class="pick-note">Answers citing Reddit, by industry</small></div></div>${strips(five(id), 'Five assistants').replace('<div class="strips"', '<div class="strips" data-shared="index-strips"')}${indexNote(linked)}</div></section>`

export const finale = (question, lead, links = []) => {
  const actionsHtml = links.length
    ? `<div class="actions middle finale-actions">${links.map(([label, href, cls = 'main']) => button(label, href, cls)).join('')}</div>`
    : `<div class="actions middle finale-actions">${button('Book a call')}${button('Free AI visibility audit', LINKS.freeAudit, 'line')}</div>`
  return `<section class="ending"><div class="wrap"><p class="ending-title">${question}</p><p class="lead">${lead}</p><div data-knot>${actionsHtml}</div></div></section>`
}
