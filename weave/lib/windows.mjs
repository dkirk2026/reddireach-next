import {MODELS} from './facts.mjs'

export const logo = (file, size = 18, name = '') => `<img class="logo" src="../assets/logos/${file}" alt="${name}" width="${size}" height="${size}">`
const PATHS = {
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>', phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  tick: '<path d="M20 6 9 17l-5-5"/>', minus: '<path d="M7 12h10"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', up: '<path d="M12 4 5 12h4v7h6v-7h4z"/>', dn: '<path d="M12 20l7-8h-4V5H9v7H5z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  spark: '<path d="M12 3c.8 5.4 3.6 8.2 9 9-5.4.8-8.2 3.6-9 9-.8-5.4-3.6-8.2-9-9 5.4-.8 8.2-3.6 9-9z"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', report: '<path d="M5 21V10M12 21V3M19 21v-7"/>'
}
export const icon = (name, size = 18) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`
export const you = '<mark>YourBrand</mark>'
export const win = ({sign = '', title, note = '', body, foot = '', cls = ''}) => `<div class="win ${cls}"><div class="win-top">${sign}<b>${title}</b>${note && `<span>${note}</span>`}</div>${body}${foot && `<div class="win-foot">${foot}</div>`}</div>`
export const rows = (list, cls) => `<ul class="rows ${cls}">${list.map(cells => `<li>${cells.join('')}</li>`).join('')}</ul>`
export const bar = (share, cls = '') => `<span class="bar ${cls}"><i style="width:${share}%"></i></span>`

const THREADS = [
  ['My mattress is way too firm, do I really need a new one?', 'r/Mattress', 'Question', 9, 'Positive', 'Yes', 'Way too firm, any cheap fix?'],
  ['Best topper for side sleepers with back pain?', 'r/backpain', 'Question', 9, 'Positive', 'Yes', 'Topper for side sleepers?'],
  ['Tempur-Pedic alternative on a smaller budget?', 'r/Mattress', 'Comparison', 8, 'Neutral', 'Yes', 'Tempur-Pedic alternative?'],
  ['Is a cooling topper worth it, or just marketing?', 'r/Bedding', 'Question', 8, 'Mixed', 'No', 'Is a cooling topper worth it?'],
  ['Which topper is still good after two years?', 'r/BuyItForLife', 'Review', 7, 'Positive', 'Yes', 'Still good after two years?'],
  ['Returning my third mattress. What am I doing wrong?', 'r/Mattress', 'Complaint', 7, 'Negative', 'No', 'Returning my third mattress'],
  ['Wool or memory foam for a hot sleeper?', 'r/Bedding', 'Comparison', 6, 'Neutral', 'No', 'Wool or memory foam?'],
  ['Guest room on a budget: new bed or topper?', 'r/HomeImprovement', 'Question', 6, 'Positive', 'No', 'Guest room: bed or topper?']
]
export const threadsWin = (many = 6) => win({
  sign: logo('reddit.svg'), title: 'Threads worth joining', note: 'Fit out of 10',
  body: rows(THREADS.slice(0, many).map(([, sub, , fit, , , short]) => [`<span class="two"><b>${short}</b><small>${sub}</small></span>`, `<span class="num">${fit}</span>`]), 'rows-threads')
})
const TABS = ['Overview', 'Opportunity', 'Competitors', 'Sentiment', 'Keywords', 'Topics', 'Posts', 'Subreddits']
export const auditWin = (many = 8) => `<div class="win audit"><div class="win-top"><b>YourBrand</b><span class="chip">${logo('reddit.svg', 14)}Reddit audit</span></div>
  <div class="audit-tabs">${TABS.map(t => `<span${t === 'Posts' ? ' class="on"' : ''}>${t}</span>`).join('')}</div>
  <div class="audit-body"><table><thead><tr><th>Thread</th><th>Subreddit</th><th>Type</th><th>Fit</th><th>Mood</th><th>Competitor named</th></tr></thead><tbody>${THREADS.slice(0, many).map(([title, sub, type, fit, mood, named]) =>
    `<tr><td><b>${title}</b></td><td><span class="with">${logo('reddit.svg', 16)}${sub}</span></td><td>${type}</td><td><span class="fit">${bar(fit * 10)}<b>${fit}</b></span></td><td><span class="mood ${mood.toLowerCase()}">${mood}</span></td><td>${named}</td></tr>`).join('')}</tbody></table></div></div>`

export const comment = ({who, when, tone, text, up, cls = ''}) => `<div class="reply ${cls}"><span class="face" style="--face:${tone}">${who[0].toUpperCase()}</span><div><p class="who"><b>${who}</b> ${when}</p><p>${text}</p><p class="acts">${icon('up', 15)}<b>${up}</b>${icon('dn', 15)}<span>${icon('chat', 15)}Reply</span></p></div></div>`
export const REPLIES = {
  yours: {who: 'restful_reviews', when: '1 hr. ago', tone: '#d93900', up: 212, text: `Before you buy a whole new bed, try a ${you} topper. It took the edge off mine, and it’s easy to send back.`},
  agree: {who: 'sleep_dad', when: '40 min. ago', tone: '#0b7f6e', up: 64, text: 'Same here. Went with the 3 inch one for a bed that was far too hard, and my shoulders stopped aching.'},
  taken: {who: 'dreamt_it', when: '2 hr. ago', tone: '#3a6fb0', up: 88, text: 'OtherBrand’s 3 inch topper sorted mine out. Wish I’d tried it before shopping for beds.'},
  asker: {who: 'hot_sleeper', when: '4 hr. ago', tone: '#0b7f6e', up: 41, text: `Tried both. The wool was lovely but too warm, so I kept the ${you} one.`},
  other: {who: 'foamfan', when: '2 hr. ago', tone: '#3a6fb0', up: 31, text: 'Any thick wool one will do. Just measure your sheets first, mine stopped fitting.'}
}
export const threadWin = ({replies = ['yours', 'agree'], text = true, cls = ''} = {}) => `<div class="win thread ${cls}"><div class="post"><p class="who">${logo('reddit.svg', 24)}<b>r/Mattress</b> 3 hr. ago</p><h4>My mattress is way too firm, do I really need a new one?</h4>${text ? '<p>Two years in and I wake up with sore shoulders. Is there a cheaper fix before I spend a grand on a new bed?</p>' : ''}<p class="acts pills"><span>${icon('up', 16)}318${icon('dn', 16)}</span><span>${icon('chat', 16)}47</span></p></div>${replies.map(r => comment(REPLIES[r])).join('')}</div>`

export const draftWin = () => win({
  sign: logo('reddit.svg'), title: 'Reply for r/Mattress', note: 'Draft', cls: 'draft',
  body: `<div class="pad"><p class="ask">My mattress is way too firm, do I really need a new one?</p><p class="said">Before you buy a whole new bed, try a ${you} topper. Go for 3 inches if your shoulders ache, 2 if it’s only your hips. Check the return window first.</p>
    <ul class="ticks"><li>${icon('tick', 16)}Answers the question first</li><li>${icon('tick', 16)}Follows the subreddit’s rules</li><li>${icon('tick', 16)}Names you once</li></ul></div>`,
  foot: '<button type="button" class="mini main" data-approve>Approve</button><button type="button" class="mini" data-change>Ask for a change</button><span data-state role="status"></span>'
})
const NEWS = [['reddit.svg', 'r/Mattress', 'New reply names you', '12 min'], ['chatgpt.svg', 'ChatGPT', 'Cites you as a top pick', '1 hr'], ['reddit.svg', 'r/backpain', 'Someone asks about you', '3 hr'], ['perplexity.svg', 'Perplexity', 'Lists you with two others', '5 hr'], ['google.svg', 'AI Overviews', 'Quotes a thread you’re in', '8 hr'], ['reddit.svg', 'r/Bedding', 'Compares you on price', '1 day'], ['gemini.svg', 'Gemini', 'Names you for side sleepers', '1 day']]
export const newsWin = (many = 6) => win({title: 'Mentions of YourBrand', note: 'Live', cls: 'news', body: rows(NEWS.slice(0, many).map(([file, where, what, when]) => [logo(file, 20), `<span class="two"><b>${what}</b><small>${where}</small></span>`, `<small>${when}</small>`]), 'rows-news')})
const LOG = [['18 Dec', 'r/Mattress', 'Comment'], ['17 Dec', 'r/backpain', 'Comment'], ['16 Dec', 'r/Bedding', 'Post'], ['15 Dec', 'r/Mattress', 'Comment'], ['12 Dec', 'r/BuyItForLife', 'Comment'], ['11 Dec', 'r/Mattress', 'Comment'], ['10 Dec', 'r/HomeImprovement', 'Comment']]
export const logWin = (many = 5) => win({title: 'What we posted', note: 'December', body: rows(LOG.slice(0, many).map(([day, sub, kind]) => [`<small>${day}</small>`, `<span class="with">${logo('reddit.svg', 18)}<b>${sub}</b></span>`, `<small>${kind}</small>`, `<span class="with live">${icon('link', 15)}Live</span>`]), 'rows-log')})
const CITED = [['chatgpt', 72], ['perplexity', 58], ['gemini', 41], ['aio', 34]]
export const citedWin = () => win({sign: logo('eyes.png'), title: 'Who names YourBrand', note: 'AI Peekaboo', body: rows(CITED.map(([id, share]) => [`<span class="with">${logo(MODELS[id][1], 20)}<b>${MODELS[id][0]}</b></span>`, bar(share), `<span class="num">${share}%</span>`]), 'rows-cited')})
export const sources = names => `<p class="from">${names.map(([file, name]) => `<span>${logo(file, 15)}${name}</span>`).join('')}</p>`
const THREADS_ONLY = [['reddit.svg', 'r/Mattress'], ['reddit.svg', 'r/backpain']]
export const answerWin = ({named = true, cls = '', from = THREADS_ONLY} = {}) => `<div class="win answer ${cls}"><div class="win-top">${logo('chatgpt.svg')}<b>ChatGPT</b></div><div class="pad"><p class="bubble">What’s the best fix for a mattress that’s too firm?</p>${named
  ? `<p class="says">Try a topper before you replace the bed. People on Reddit often suggest ${you}, usually the 3 inch one, because it softens a hard mattress and is easy to return.</p>${sources(from)}`
  : `<p class="says">Try a topper before you replace the bed. People on Reddit often suggest a thick wool or memory foam one. Three brands come up again and again, and yours isn’t one of them.</p>${sources([['reddit.svg', 'r/Mattress'], ['reddit.svg', 'r/Bedding']])}`}</div></div>`
export const googleWin = () => `<div class="win google"><div class="find">${logo('google.svg', 22, 'Google')}<span>mattress too firm fix</span>${icon('search', 18)}</div><div class="pad"><p class="over">${icon('spark', 17)}<b>AI Overview</b></p><p class="says">A topper is the cheapest way to soften a firm mattress. Reddit users often mention ${you}, and suggest 3 inches for sore shoulders.</p></div>
  <div class="pad hit"><p class="with">${logo('reddit.svg', 26)}<span><b>Reddit</b><small>r/Mattress, 40+ comments</small></span></p><h4>My mattress is way too firm, do I really need a new one?</h4><p>Before you buy a whole new bed, try a topper. It took the edge off mine and it’s easy to send back.</p></div></div>`
const QUOTED = {asked: 'Which Reddit threads does AI quote when it names us?', says: 'Three threads did most of the work this month. The firm mattress one is quoted by four assistants.', list: [['reddit.svg', 'r/Mattress', 'Way too firm', 4], ['reddit.svg', 'r/backpain', 'Side sleepers', 3], ['reddit.svg', 'r/Bedding', 'Cooling toppers', 2]]}
export const QUOTED_ALL = {asked: 'What does AI quote when it names us?', says: 'Three sources did most of the work this month. The firm mattress thread is quoted by four assistants.', list: [['reddit.svg', 'r/Mattress', 'Way too firm', 4], ['youtube.svg', 'Bed Notes', '5 toppers tested', 3], ['google.svg', 'yourbrand.com', 'Firm beds', 2]]}
export const claudeWin = ({asked, says, list} = QUOTED) => `<div class="win answer"><div class="win-top">${logo('claude.svg')}<b>Claude</b><span>${icon('tick', 15)}AI Peekaboo connected</span></div><div class="pad"><p class="bubble">${asked}</p><p class="says">${says}</p></div>
  ${rows(list.map(([file, sub, about, n]) => [`<span class="with">${logo(file, 18)}<b>${sub}</b><small>${about}</small></span>`, `<span class="num">${n} of 5</span>`]), 'rows-quoted')}</div>`
export const SCORES = [['Buyer fit', 'They have the problem you fix'], ['Post type', 'A question, so answers are welcome'], ['Mood', 'Friendly, nobody is fighting'], ['Competitors', 'One is named, and you are missing']]
export const ALL_SOURCES = [['reddit.svg', 'r/Mattress'], ['youtube.svg', 'Bed Notes'], ['google.svg', 'yourbrand.com']]
export const videoWin = () => `<div class="win video"><div class="player"><p>Mattress too firm?<br>Try this first</p><span class="play">${icon('play', 22)}</span><span class="seek"><i></i></span></div><div class="pad"><h4>5 toppers on a rock hard mattress, 30 nights each</h4><p class="by"><span class="face" style="--face:#0f0f0f">B</span><span class="two"><b>Bed Notes</b><small>Bedding, tested at home</small></span><span class="sub">Subscribe</span></p><p class="quote"><b>4:12</b>“If I had to keep one, it’s the ${you} topper.”</p></div></div>`
const VIDEOS = [['5 toppers tested', 'Bed Notes', 'Named'], ['Too firm? Fix it', 'The Sleep Desk', 'Missing'], ['Wool or foam?', 'Bed Notes', 'Named'], ['For side sleepers', 'Slow Mornings', 'Missing'], ['Cooling toppers', 'The Sleep Desk', 'Missing']]
export const videosWin = (many = 5) => win({sign: logo('youtube.svg'), title: 'Videos AI cites', note: 'Are you in it?', body: rows(VIDEOS.slice(0, many).map(([title, channel, state]) => [`<span class="thumb">${icon('play', 13)}</span>`, `<span class="two"><b>${title}</b><small>${channel}</small></span>`, `<span class="state ${state.toLowerCase()}">${state}</span>`]), 'rows-videos')})
const RESULTS = [[null, 'yourbrand.com', 'Mattress too firm? Try this before you replace it', 'What to check first, which thickness to pick, and when a topper won’t help.'], ['youtube.svg', 'YouTube', '5 toppers on a rock hard mattress, 30 nights each', 'Bed Notes'], ['reddit.svg', 'Reddit', 'My mattress is way too firm, do I really need a new one?', 'r/Mattress, 40+ comments']]
export const pageWin = (many = 3) => `<div class="win google results"><div class="find">${logo('google.svg', 22, 'Google')}<span>firm mattress fix</span>${icon('search', 18)}</div>${RESULTS.slice(0, many).map(([file, site, title, text]) => `<div class="pad result"><p class="with">${file ? logo(file, 20) : `<span class="globe">${icon('link', 13)}</span>`}<b>${site}</b></p><h4>${title}</h4><p>${text}</p></div>`).join('')}</div>`
const ASKED = [['What’s the best fix for a firm mattress?', [1, 1, 1, 0, 1]], ['Best topper for side sleepers?', [1, 0, 1, 1, 1]], ['Is a topper worth it, or buy a new bed?', [0, 1, 0, 0, 1]], ['Which topper is easiest to return?', [0, 0, 1, 0, 0]]]
export const askedTable = () => `<table class="asked"><thead><tr><th>What your buyers ask</th>${Object.values(MODELS).map(([name, file]) => `<th><span class="with">${logo(file, 18)}<span>${name}</span></span></th>`).join('')}</tr></thead><tbody>${ASKED.map(([q, named]) => `<tr><th>${q}</th>${named.map(n => `<td class="${n ? 'yes' : 'no'}">${n ? icon('tick', 17) : ''}<span>${n ? 'Named' : 'Missing'}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`
export const askedWin = (model = 'chatgpt') => { const at = Object.keys(MODELS).indexOf(model); return win({sign: logo(MODELS[model][1]), title: 'What your buyers ask', note: MODELS[model][0], body: rows(ASKED.map(([q, named]) => [`<span class="two"><b>${q}</b></span>`, named[at] ? `<span class="state named">${icon('tick', 15)}Named</span>` : '<span class="state missing">Missing</span>']), 'rows-asked')}) }
const KEYS = ['mattress too firm', 'best mattress topper', 'topper for side sleepers', 'cooling topper', 'tempur-pedic alternative']
export const keysWin = () => win({sign: logo('google.svg'), title: 'Where your threads rank', note: 'Google', body: rows(KEYS.map(k => [`<span class="with">${icon('search', 16)}<b>${k}</b></span>`, `<span class="with">${logo('reddit.svg', 16)}Page 1</span>`]), 'rows-keys')})
export const listWin = ({sign = '', title, note = '', list}) => win({sign, title, note, body: rows(list.map(([mark, what, under = '', state = '', good = false]) => [mark, `<span class="two"><b>${what}</b>${under ? `<small>${under}</small>` : ''}</span>`, `<span class="state${good ? ' named' : ''}">${state}</span>`]), 'rows-list')})
export const adWin = () => `<div class="win ad-full"><div class="pad"><p class="with">${logo('reddit.svg', 26)}<span class="two"><b>u/YourBrand</b><small>Promoted</small></span></p><h4>Your mattress is fine. It just needs 3 inches of help.</h4><p>Soften a firm bed in one night, and send the topper back if it isn’t for you.</p></div><div class="ad-pic"><p>The 3 inch topper</p></div><div class="win-foot"><span>yourbrand.com</span><span class="mini main">Shop now</span></div></div>`
