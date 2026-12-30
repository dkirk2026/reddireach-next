import {MODELS} from './facts.mjs'
import {icon, listWin, logo, rows, sources, win, you} from './windows.mjs'

export {listWin, logo, icon}
const t4 = text => `<p class="h4">${text}</p>`

const QUESTION = 'Project tool for a 10-person team?'
export const brandReply = ({when = '1 hr. ago', text}) => `<div class="reply"><span class="face" style="--face:#d93900">Y</span><div><p class="who"><b>YourBrand</b> ${when}</p><p>${text}</p><p class="acts">${icon('up', 15)}${icon('dn', 15)}<span>${icon('chat', 15)}Reply</span></p></div></div>`
export const postWin = ({sub, ago, title, text = '', replies = []}) => `<div class="win thread"><div class="post"><p class="who">${logo('reddit.svg', 24)}<b>${sub}</b> ${ago}<span class="ex">Example</span></p>${t4(title)}${text ? `<p>${text}</p>` : ''}<p class="acts pills"><span>${icon('up', 16)}Vote${icon('dn', 16)}</span><span>${icon('chat', 16)}Comments</span></p></div>${replies.map(brandReply).join('')}</div>`
export const REPLIES = {brand: {text: `I’m replying for ${you}. For a team of ten, I’d start with task owners and due dates. Do you also need to track billable hours?`}}
export const threadWin = ({replies = ['brand'], text = true, question = QUESTION} = {}) => postWin({sub: 'r/smallbusiness', ago: '3 hr. ago', title: question, text: text ? 'Spreadsheets worked when we were four people. Now nobody knows who owns what. Is there something simple that doesn’t charge a fortune per seat?' : '', replies: replies.map(r => REPLIES[r])})

const SAID = 'How many of the ten need paid seats? Compare the total with a flat team price before you switch.'
export const draftWin = ({said = SAID, question = QUESTION} = {}) => win({
  sign: logo('reddit.svg'), title: 'This week’s posts', note: 'Example reply draft', cls: 'draft',
  body: `<div class="pad"><p class="ask">${question}</p><p class="said">I’m replying for ${you}. ${said}</p>
    <ul class="ticks"><li>${icon('tick', 16)}Names the company</li><li>${icon('tick', 16)}Gives a way to compare</li><li>${icon('tick', 16)}Follows the subreddit’s rules</li></ul></div>`
})

const THREADS = [
  [QUESTION, 'r/smallbusiness', 9], ['Leaving spreadsheets, what next?', 'r/agency', 9], ['Cheaper per-seat options?', 'r/smallbusiness', 8],
  ['Is a client portal worth it?', 'r/agency', 8], ['Still happy after a year?', 'r/projectmanagement', 7], ['Moving 200 tasks over', 'r/projectmanagement', 7]
]
export const threadsWin = (many = 6) => win({
  sign: logo('reddit.svg'), title: 'Product fit, out of 10', note: 'Example',
  body: rows(THREADS.slice(0, many).map(([short, sub, fit]) => [`<span class="two"><b>${short}</b><small>${sub}</small></span>`, `<span class="num">${fit}</span>`]), 'rows-threads')
})
const AUDIT = [
  [QUESTION, 'r/smallbusiness', 'Strong'], ['What should a small agency use instead of spreadsheets?', 'r/agency', 'Strong'],
  ['Project tool that doesn’t charge per seat?', 'r/smallbusiness', 'Strong'], ['Is a client portal worth paying for?', 'r/agency', 'Some'],
  ['Which tool is still good after a year?', 'r/projectmanagement', 'Some'], ['Kanban or lists for a team of five?', 'r/projectmanagement', 'Some']
]
export const REDDIT_AUDIT = [
  ['Can I import tasks from a spreadsheet?', 'r/projectmanagement', 'Strong'], ['Which tool has a longer free trial?', 'r/smallbusiness', 'Strong'],
  ['Can clients see a project without a login?', 'r/agency', 'Strong'], ['Has anyone used one tool for a whole year?', 'r/projectmanagement', 'Some'],
  ['Does the free plan cover a team of five?', 'r/smallbusiness', 'Some'], ['How long does moving over take?', 'r/agency', 'Some']
]
export const auditWin = (list = AUDIT) => `<div class="win audit"><div class="win-top"><b>Thread audit</b><span class="chip">${logo('reddit.svg', 14)}Example</span></div>
  <div class="audit-tabs">${['Threads', 'Subreddits', 'Competitors'].map((t, i) => `<span${i ? '' : ' class="on"'}>${t}</span>`).join('')}</div>
  <div class="audit-body"><table><thead><tr><th>Thread</th><th>Subreddit</th><th>Buying intent</th></tr></thead><tbody>${list.map(([title, sub, intent]) =>
    `<tr><td><b>${title}</b><small class="where">${sub}</small></td><td><span class="with">${logo('reddit.svg', 16)}${sub}</span></td><td>${intent}</td></tr>`).join('')}</tbody></table></div></div>`

const NEWS = [['reddit.svg', 'r/smallbusiness', 'Asks about a refund', 'Complaint'], ['chatgpt.svg', 'ChatGPT', 'Mentions your tool', 'Answer'], ['reddit.svg', 'r/agency', 'Someone asks about you', 'Question'], ['perplexity.svg', 'Perplexity', 'Lists you with two others', 'Answer'], ['google.svg', 'AI Overviews', 'Cites a thread about you', 'Citation'], ['reddit.svg', 'r/projectmanagement', 'Compares you on price', 'Comparison']]
export const newsWin = (many = 6) => win({title: 'Mentions of YourBrand', note: 'Example', cls: 'news', body: rows(NEWS.slice(0, many).map(([file, where, what, kind]) => [logo(file, 20), `<span class="two"><b>${what}</b><small>${where}</small></span>`, `<small>${kind}</small>`]), 'rows-news')})

const CITED = [['chatgpt', 'Cites r/smallbusiness', 'Names you', true], ['perplexity', 'Cites yourbrand.com', 'Names you', true], ['gemini', 'Cites r/agency', 'Not named'], ['aio', 'Cites a YouTube video', 'Not named']]
export const CITED_HOT = [['chatgpt', 'Cites r/agency', 'Names you', true], ['gemini', 'Cites a software review site', 'Not named'], ['perplexity', 'Cites yourbrand.com', 'Names you', true], ['aio', 'Cites a YouTube video', 'Not named']]
export const CITED_SOFTWARE = [['chatgpt', 'Cites r/SaaS', 'Mentions YourBrand', true], ['perplexity', 'Cites a review site', 'Not named'], ['gemini', 'Cites yourbrand.com', 'Mentions YourBrand', true], ['aio', 'Cites r/projectmanagement', 'Not named']]
export const citedWin = (list = CITED, title = 'Is a project tool worth it for five people?') => listWin({sign: logo('eyes.png'), title, note: 'Example', list: list.map(([id, cites, state, good]) => [logo(MODELS[id][1], 20), MODELS[id][0], cites, state, good])})

const THREADS_ONLY = [['reddit.svg', 'r/smallbusiness']]
export const answerWin = ({named = true, cls = '', from = THREADS_ONLY} = {}) => `<div class="win answer ${cls}"><div class="win-top">${logo('chatgpt.svg')}<b>ChatGPT</b><span>Example</span></div><div class="pad"><p class="bubble">Which project tool works for a 10-person team?</p>${named
  ? `<p class="says">A team of ten could start with task owners and due dates. In r/smallbusiness, ${you} also suggests checking whether you need time tracking.</p>${sources(from)}`
  : `<p class="says">Reddit discussions compare the same three project tools again and again, and yours isn’t one of them.</p>${sources([['reddit.svg', 'r/smallbusiness'], ['reddit.svg', 'r/agency']])}`}</div></div>`
export const googleWin = () => `<div class="win google"><div class="find">${logo('google.svg', 22, 'Google')}<span>project tool for small teams</span>${icon('search', 18)}</div><div class="pad"><p class="over">${icon('spark', 17)}<b>AI Overview</b><span class="ex">Example</span></p><p class="says">In r/smallbusiness, ${you} suggests starting with task owners and due dates, then checking whether the team needs time tracking.</p></div>
  <div class="pad hit"><p class="with">${logo('reddit.svg', 26)}<span><b>Reddit</b><small>r/smallbusiness</small></span></p>${t4(QUESTION)}<p>${REPLIES.brand.text}</p></div></div>`

const QUOTED = {asked: 'How do I compare project tools?', list: [['YourBrand mentioned', 'Yes'], ['yourbrand.com cited', 'No'], ['Other source cited', 'Reddit thread', 'reddit.svg']]}
export const QUOTED_ALL = {asked: 'Is a project tool worth it for a small team?', list: [['YourBrand mentioned', 'Yes'], ['yourbrand.com cited', 'Yes'], ['Reddit thread cited', 'Yes', 'reddit.svg'], ['YouTube video cited', 'No', 'youtube.svg']]}
export const reportWin = ({asked, list} = QUOTED, [name, mark] = ['Claude', 'claude.svg']) => `<div class="win answer"><div class="win-top">${logo(mark)}<b>${name}</b><span>Example report</span></div><div class="pad"><p class="bubble">${asked}</p></div>
  ${rows(list.map(([field, value, file]) => [`<span class="with">${file ? logo(file, 18) : ''}<b>${field}</b></span>`, `<span class="num">${value}</span>`]), 'rows-quoted')}</div>`
export const COMPETITOR_REPORT = {asked: 'Best project tool for client work?', list: [['YourBrand mentioned', 'No'], ['A competitor mentioned', 'Yes'], ['Buying guide cited', 'Yes'], ['yourbrand.com cited', 'No']]}

export const videoWin = ({title = 'Project tools for small teams: what to check first', chapter = ['1:40', 'Chapter: moving off spreadsheets'], player = 'Outgrew your<br>spreadsheets?'} = {}) => `<div class="win video"><div class="player"><p>${player}</p><span class="play">${icon('play', 22)}</span><span class="seek"><i></i></span></div><div class="pad">${t4(title)}<p class="by"><span class="face" style="--face:#d93900">Y</span><span class="two"><b>YourBrand</b><small>Example channel</small></span><span class="sub">Subscribe</span></p><p class="quote"><b>${chapter[0]}</b>${chapter[1]}</p></div></div>`
const VIDEOS = [['Project tools compared', 'Team Notes', 'Named'], ['Outgrew sheets?', 'The Ops Desk', 'Missing'], ['Kanban or lists?', 'Team Notes', 'Named'], ['For small agencies', 'Small Shop Ops', 'Missing'], ['Client portals', 'The Ops Desk', 'Missing']]
const NAMED = {Named: 'Brand named', Missing: 'Brand not named'}
export const videosWin = (many = 5) => win({sign: logo('youtube.svg'), title: 'Which videos name your product?', note: 'Example', body: rows(VIDEOS.slice(0, many).map(([title, channel, state]) => [`<span class="thumb">${icon('play', 13)}</span>`, `<span class="two"><b>${title}</b><small>${channel}</small></span>`, `<span class="state ${state.toLowerCase()}">${NAMED[state]}</span>`]), 'rows-videos')})

const RESULTS = [[null, 'yourbrand.com', 'Outgrew spreadsheets? What to check before you switch', 'How many seats you need, what to import first and which tools it should connect to.'], ['youtube.svg', 'YouTube', 'Project tools for small teams: what to check first', 'YourBrand'], ['reddit.svg', 'Reddit', QUESTION, 'r/smallbusiness']]
export const pageWin = (many = 3, brand = RESULTS[0][3], titles = []) => `<div class="win google results"><div class="find">${logo('google.svg', 22, 'Google')}<span>project tool for small teams</span>${icon('search', 18)}</div>${RESULTS.slice(0, many).map(([file, site, title, text], i) => `<div class="pad result"><p class="with">${file ? logo(file, 20) : `<span class="globe">${icon('link', 13)}</span>`}<b>${site}</b></p>${t4(titles[i] || title)}<p>${i ? text : brand}</p></div>`).join('')}</div>`

export const AD_TITLE = 'Still running projects in spreadsheets?'
export const adWin = () => `<div class="win ad-full"><div class="pad"><p class="with">${logo('reddit.svg', 26)}<span class="two"><b>u/YourBrand</b><small>Promoted</small></span></p>${t4(AD_TITLE)}<p>Compare plans, seats and imports before you switch.</p></div><div class="ad-pic"><p>Example ad</p></div><div class="win-foot"><span>yourbrand.com</span><span class="mini main">Compare plans</span></div></div>`
export const adPeek = () => `<div class="peek"><div class="win ad"><p class="with">${logo('reddit.svg', 24)}<b>u/YourBrand</b><small>Promoted</small></p>${t4(AD_TITLE)}</div></div>`
