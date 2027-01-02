import {EXAMPLE_VIDEOS, FAQS, LINKS, MODELS, TOOLS} from './facts.mjs'
import {actions, button, heading, proof} from './parts.mjs'
import {AI_FAQS, ALL_SERVICES, PLATFORMS} from './platforms.mjs'
import {LADDER, TERMS} from './offer.mjs'
import {buy, fourCards, has, price} from './round3.mjs'
import {answerWin, auditWin, citedWin, draftWin, googleWin, icon, logo, newsWin, threadsWin, threadWin} from './windows.mjs'

const service = id => ALL_SERVICES.find(s => s.id === id)
export const FOURTH = {
  round: 4, styles: ['platforms', 'round3', 'round4'], example: EXAMPLE_VIDEOS,
  services: ['reddit', 'youtube', 'geo', 'seo', 'links', 'ads'].map(service),
  about: 'The Reddit marketing agency for brands that want to be recommended by people and by AI, on Reddit first, then YouTube, Google and ChatGPT.'
}

export const sentences = text => text.split(/(?<=\.)\s+/).map(s => `<span class="line">${s}</span>`).join(' ')
export const hero = look => `<section class="hero"><div class="wrap opening"><h1>${sentences(look.head)}</h1><p class="lead">${look.lead}</p>${actions()}${proof()}</div>${fourCards()}</section>`

const LIFE = [
  ['Day 1', 'Someone asks', 'We spot the question while it’s fresh, score it, and send you a reply to approve.', () => threadsWin(5)],
  ['Week 1', 'Your reply earns its place', 'It answers the question first. People vote it up, and others start to agree with it.', () => threadWin({text: false})],
  ['Month 2', 'Google finds the thread', 'The page starts to rank for what your buyers type, with your reply sitting in it.', googleWin],
  ['Month 4', 'AI starts to quote it', 'Assistants read the page, repeat the advice and name you to people you never met.', answerWin]
]
const TONE = {reddit: '#ff4500', google: '#1f56cf', chatgpt: '#8d8b85'}
export const bend = (i, tones) => {
  const d = i % 2 ? -1 : 1, paths = Array.from({length: 13}, (_, n) => { const a = 500 - d * (250 + (n - 6) * 11), b = 500 + d * (250 + (n - 6) * 11); return `M${a} 0C${a} 90 ${b} 60 ${b} 150` })
  const paint = tones ? `<defs><linearGradient id="bend-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TONE[tones[i]]}"/>${tones[i] === tones[i + 1] ? '' : '<stop offset=".5" stop-color="#b8b4ae"/>'}<stop offset="1" stop-color="${TONE[tones[i + 1]]}"/></linearGradient></defs>` : ''
  return `<svg class="bend" viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true"${tones ? ` style="--line:url(#bend-${i})"` : ''}>${paint}${paths.map(p => `<path d="${p}"/>`).join('')}${paths.filter((_, n) => n % 3 === 0).map((p, k) => `<path class="pulse" pathLength="1" style="--k:${k}" d="${p}"/>`).join('')}</svg>`
}
export const when = (text, tone) => tone ? `<small class="with">${logo(PLATFORMS[tone][1], 18, PLATFORMS[tone][0])}<span>${text}</span></small>` : `<small>${text}</small>`
export const journey = ({flow = '', tones = null, cls = ''} = {}) => `<section class="part life ${cls}" id="how"><div class="wrap">${heading('The life of a thread with you in it', '', 'middle')}${flow}
  ${LIFE.map(([date, title, text, picture], i) => `<article class="stop"><div>${when(date, tones && tones[i])}<h3>${title}</h3><p class="lead">${text}</p></div><div class="stop-pic">${picture()}</div></article>${i < LIFE.length - 1 ? bend(i, tones) : ''}`).join('')}</div></section>`
const FROM = ['r/Mattress', 'r/backpain', 'r/Bedding', 'r/BuyItForLife', 'r/HomeImprovement']
export const flow = () => `<div class="flow" data-flow><canvas aria-hidden="true"></canvas><div class="wrap"><ul class="from-list">${FROM.map(s => `<li data-from>${logo('reddit.svg', 20)}${s}</li>`).join('')}</ul><div class="hub" data-hub>${threadWin({text: false, replies: []})}</div><ul class="to-list">${Object.values(MODELS).map(([name, file]) => `<li data-to>${logo(file, 20)}${name}</li>`).join('')}</ul></div></div>`

const SAYING = 'People stopped trusting ads and started asking strangers. Then AI started asking the same strangers. So we go where the asking happens.'
export const saying = (cls = '', text = SAYING) => { const lit = text.split(' ').map(w => `<span data-lit>${w}</span>`); return `<section class="part statement ${cls}"><div class="wrap"><p class="saying" data-progress>${lit.slice(0, -1).join(' ')}&nbsp;${lit.at(-1)}</p></div></section>` }

export const silk = (way, inside, cls = '') => `<div class="ground ${way}-tint ${cls}" data-lines="${way}">${inside}</div>`
export const texture = (name, inside, cls = '') => `<div class="ground ${name} ${cls}">${inside}</div>`

const JOBS = [
  ['Know which threads decide the sale', 'We read every thread about your category and score it for buyer fit, mood and who gets named. You see the list before we write a word.', ['Buyer fit', 'Mood', 'Competitors', 'Keywords'], ['Reddit marketing', LINKS.reddit], auditWin],
  ['Say something worth voting up', 'Your reply answers the question first and mentions you once, where it helps. Real people write it, and nothing goes out before you say yes.', ['Written by people', 'Approved by you', 'No bots'], ['See the plans', '#pricing'], draftWin],
  ['Hear about it the same day', 'Someone praises you, compares you or complains about you. You find out while the thread is still warm and there is time to answer.', [['reddit.svg', 'Reddit'], ['chatgpt.svg', 'ChatGPT'], ['perplexity.svg', 'Perplexity'], ['google.svg', 'Google']], ['Book a call', LINKS.book], () => newsWin(7)],
  ['Watch AI start to name you', 'Every plan comes with AI Peekaboo, so you see which assistants name you, how often, and which threads they quoted to get there.', ['5 AI assistants', 'Citations', 'Monthly review'], ['AI search', LINKS.geo], citedWin]
]
export const chip = c => Array.isArray(c) ? `<li>${logo(c[0], 17)}${c[1]}</li>` : `<li>${c}</li>`
export const jobs = (grounds, paint, cls = '', list = JOBS) => `<section class="part jobs ${cls}"><div class="wrap">${list.map(([title, text, chips, [label, href], picture], i) => `<article class="job"><div><h2>${title}</h2><p class="lead">${text}</p><ul class="chips">${chips.map(chip).join('')}</ul>${button(label, href, 'line')}</div>${paint(grounds[i], `<div class="shown">${picture()}</div>`)}</article>`).join('')}</div></section>`

const join = `<div class="join"><span>${logo('reddit.svg', 40)}</span><i></i><span class="us"><img src="../assets/logos/mark.png" alt="ReddiReach" width="52" height="52"></span><i></i><span>${logo('chatgpt.svg', 40)}</span></div>`
const AD = `<div class="peek"><div class="win ad"><p class="with">${logo('reddit.svg', 24)}<b>u/YourBrand</b><small>Promoted</small></p><h4>Your mattress is fine. It just needs 3 inches of help.</h4></div></div>`
const SITES = `<div class="peek"><ul class="sites">${[['google.svg', 'Google'], ['perplexity.svg', 'Perplexity'], ['gemini.svg', 'Gemini']].map(([f, n]) => `<li>${logo(f, 26)}<b>${n}</b></li>`).join('')}</ul></div>`
const WAYS = [[AD, 'ads', 'Reach the ones who haven’t asked yet', 'Reddit ads in the communities where your buyers already spend time, aimed at people ready to choose.'], [SITES, 'links', 'Get quoted beyond Reddit too', 'Links and mentions on the sites Google and AI already lean on, so your name turns up in more places.']]
export const go = (label, href) => `<a class="go" href="${href}">${label}${icon('arrow', 16)}</a>`
export const redditFirst = (grounds, paint, cls = '') => `<section class="part ${cls}" data-ways><div class="wrap">${heading('Reddit first. The rest follows from it.', 'One senior team for the threads, the videos, the ads and the pages AI reads next.')}<div class="ways">
  <article class="way wide">${paint(grounds[0], join)}<div><h3>Work with a specialist Reddit team</h3><p>People on our team have run Reddit marketing campaigns for 500+ brands since 2018, following each community’s rules with zero bots or bought votes.</p>${go('Reddit marketing', LINKS.reddit)}</div></article>
  ${WAYS.map(([picture, id, title, text], i) => `<article class="way">${paint(grounds[i + 1], picture)}<div><h3>${title}</h3><p>${text}</p>${go(service(id).name, LINKS[id])}</div></article>`).join('')}</div></div></section>`

const TOOLS4 = [TOOLS[0], ['youtube.svg', 'YouTube', 'Videos and transcripts'], ...TOOLS.slice(1).filter(([, name]) => name !== 'Apollo.io')]
export const tools = (cls = '') => `<section class="part ${cls}" data-tools><div class="wrap">${heading('Run on tools you already know')}<ul class="tools">${TOOLS4.map(([file, name, text]) => `<li>${logo(file, 34)}<div><b>${name}</b><small>${text}</small></div></li>`).join('')}</ul></div></section>`

export const strips = (list, label) => `<div class="strips" data-tabs data-turn="5200" role="tablist" aria-label="${label}" style="--others:${list.length - 1}">${list.map(({ground, name, sign, inside}, i) => `<div class="strip ${ground}${i ? '' : ' on'}" data-panel="${i}" role="presentation"><button type="button" role="tab" id="t${i}" aria-controls="v${i}" aria-selected="${!i}"><span class="sign">${sign}</span><b>${name}</b></button><div class="open" role="tabpanel" id="v${i}" aria-labelledby="t${i}" data-panel="${i}">${inside}</div></div>`).join('')}</div>`

const band = on => `<div class="band">${on.map(id => `<span class="p-${id}">${logo(PLATFORMS[id][1], 24, PLATFORMS[id][0])}</span>`).join('')}</div>`
const pack = p => `<article class="package${p.best ? ' best' : ''}"${p.id === 'reddit-youtube' ? ' id="youtube"' : ''}>${band(p.on)}<div class="package-body"><h3>${p.name}</h3><p class="line">${p.line}</p>${price(p)}${buy(p)}${has(p)}</div></article>`
export const pricing = (cls = '', title = 'Pick where you want to be found') => `<section class="part ${cls}" id="pricing"><div class="wrap">${title ? heading(title, TERMS.replace('AI Peekaboo', 'AI&nbsp;Peekaboo')) : ''}<div class="ladder">${LADDER.map(pack).join('')}</div>
  <p class="custom"><span>Working at full scale? A custom plan adds unlimited subreddits, digital PR and a dedicated account manager.</span><a href="${LINKS.custom}">Contact sales${icon('arrow', 15)}</a></p></div></section>`

const question = text => FAQS.find(([q]) => q === text)
export const FAQS4 = [question('Do you use bots or fake accounts?'), question('How long until we see results?'), AI_FAQS[0], AI_FAQS[1], question('Which AI assistants do you work on?'), question('Is there a minimum contract?')]
