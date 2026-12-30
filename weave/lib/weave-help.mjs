import {PLATFORMS} from './platforms.mjs'
import {icon, logo} from './windows.mjs'

const DRAWN = {
  write: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>', target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  megaphone: '<path d="M3 10v4h4l7 5V5L7 10H3z"/><path d="M18 9a4 4 0 0 1 0 6"/>', swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  title: '<path d="M4 6h16M4 12h10M4 18h7"/>', partner: '<path d="M8 12h8M5 8a4 4 0 0 0 0 8h3M19 8a4 4 0 0 1 0 8h-3"/>'
}
export const drawn = (name, size) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${DRAWN[name]}</svg>`
const face = '<span class="face" style="--face:#d93900">Y</span>'
const ex = '<span class="snip-ex">Example</span>'

const SNIPS = {
  reddit: () => `<div class="snip snip-thread">${ex}<p class="snip-top">${logo('reddit.svg', 18)}<b>r/smallbusiness</b><span>3 hr. ago</span></p><p class="snip-q">Project tool for <span class="nw">a 10-person team?</span></p><div class="snip-reply">${face}<p><b>YourBrand</b>I’m replying for YourBrand. Start with task owners and due dates.</p></div></div>`,
  youtube: () => `<div class="snip snip-video">${ex}<div class="snip-player"><p>Outgrew your spreadsheets?</p><span class="play">${icon('play', 16)}</span><span class="seek"><i></i></span></div><p class="snip-q">Project tools: what to check first</p><p class="snip-by">${face}<b>YourBrand</b></p></div>`,
  google: () => `<div class="snip snip-search">${ex}<p class="snip-find">${logo('google.svg', 18, 'Google')}<span class="typed">project tool for small teams</span></p><div class="snip-result"><p class="snip-site"><span class="globe">${icon('link', 11)}</span><b>yourbrand.com</b></p><p class="snip-q">Outgrew spreadsheets? What to check before you switch</p></div></div>`,
  chatgpt: () => `<div class="snip snip-answer">${ex}<p class="snip-bubble">Which project tool works for a <span class="nw">10-person</span> team?</p><p class="snip-says"><b>YourBrand</b> suggests starting with task owners and due dates.</p><p class="snip-src"><span>${logo('reddit.svg', 14)}r/smallbusiness</span><span>${icon('link', 12)}yourbrand.com</span></p></div>`
}

export const CHANNELS = [
  ['reddit', 'Join the Reddit threads where buyers compare', 'Our team writes your Reddit posts and replies.'],
  ['youtube', 'Show buyers how your product works', /* two lines at 1280, as its siblings (measured) */ 'Bring a buyer question and a video from your channel.'],
  ['google', 'Fix your pages for the searches buyers make', 'We fix search issues and write articles buyers can find.'],
  ['chatgpt', 'See what AI answers say about your brand', 'We track ChatGPT, Gemini, Perplexity and Google AI answers.']
]

export const channels = (list = CHANNELS) => `<div class="wrap channels">${list.map(([id, title, text], i) => `<article class="channel p-${id}" style="--i:${i}"><div class="channel-pic"><p class="with">${logo(PLATFORMS[id][1], 22)}<b>${PLATFORMS[id][0]}</b></p>${SNIPS[id]()}</div><div class="channel-text"><h2 class="channel-title">${title}</h2><p>${text}</p></div></article>`).join('')}</div>`

const mark = what => PLATFORMS[what] ? logo(PLATFORMS[what][1], 26, PLATFORMS[what][0]) : what.startsWith('<') ? what : DRAWN[what] ? drawn(what, 24) : icon(what, 24)
const band = (what, tone) => PLATFORMS[what] ? `p-${what}` : `p-${tone}`
export const helps = (list, tone = 'reddit', cls = '') => `<div class="wrap helps${list.length === 3 ? ' three' : ''}${cls}">${list.map(([what, title, text], i) => `<article class="help" style="--i:${i}"><div class="help-band ${band(what, tone)}"><span class="help-mark">${mark(what)}</span></div><h2 class="help-title">${title}</h2><p>${text}</p></article>`).join('')}</div>`
