import {MODELS} from './facts.mjs'
import {heading} from './parts.mjs'
import {silk} from './round4.mjs'
import {win} from './windows.mjs'
import {CITED_SOFTWARE, citedWin, draftWin, icon, listWin, logo, postWin, reportWin, videosWin} from './weave-windows.mjs'
import {drawn} from './weave-help.mjs'

const TURN = 6000

const stageTab = ([name, text, , ground], i) => `<div class="m-item${i ? '' : ' on'}" role="presentation" data-panel="${i}"><button type="button" role="tab" id="s${i}" aria-controls="sv${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}"${ground ? ` data-ground="${ground}"` : ''}><span class="m-no">${i + 1}</span><span class="m-words"><b>${name}</b><span class="m-text">${text}</span></span></button><i class="m-bar" aria-hidden="true"></i></div>`
const stageView = ([, , view], i) => `<div class="m-view${i ? '' : ' on'}" role="tabpanel" id="sv${i}" aria-labelledby="s${i}" data-panel="${i}">${view()}</div>`

export const method = ({title, stages, ground, note = ''}) => `<section class="part method" id="how"><div class="wrap">${heading(title, '', 'middle')}${note}
  <div class="m-box" data-tabs data-turn="${TURN}" style="--turn:${TURN}ms"><div class="m-list" role="tablist" aria-label="${title}" aria-orientation="vertical">${stages.map(stageTab).join('')}</div>
  <div class="m-views">${silk(stages[0][3] || ground, `<div class="m-stack">${stages.map(stageView).join('')}</div>`)}</div></div></div></section>`

const doc = drawn('doc', 20)
const report = icon('report', 20)
const reddit = logo('reddit.svg', 20)
const letter = l => `<span class="m-letter">${l}</span>`

export const SEO_STAGES = {
  audit: () => listWin({sign: logo('google.svg'), title: 'Site audit: yourbrand.com', note: 'Example', list: [
    [icon('search', 20), 'Pricing page', 'Blocked from search crawlers', 'Fix'],
    [icon('chat', 20), 'Switching questions', 'No page answers them yet', 'Plan'],
    [icon('link', 20), 'Product pages', 'Structured data in place', 'OK', true],
    [icon('spark', 20), 'AI crawlers', 'Allowed in robots.txt', 'OK', true]
  ]}),
  build: () => listWin({sign: drawn('doc', 18), title: 'This month’s articles', note: 'Example', list: [
    [doc, 'Outgrew spreadsheets? What to check before you switch', 'Article', 'Published', true],
    [doc, 'How many seats does a 10-person team need?', 'Article', 'In review'],
    [doc, 'Can I import tasks from a spreadsheet?', 'Help page', 'Drafting'],
    [doc, 'Is a client portal worth paying for?', 'Article', 'Planned']
  ]}),
  track: () => listWin({sign: icon('search'), title: 'What we track', note: 'Example', list: [
    [logo('gsc.png', 20, 'Google Search Console'), 'Rankings and clicks', 'Google Search Console', 'Tracked'],
    [report, 'Visits from search', 'Your analytics', 'Tracked'],
    [logo('eyes.png', 20, 'AI Peekaboo'), 'AI mentions', 'AI&nbsp;Peekaboo', 'Tracked']
  ]})
}

export const LINK_STAGES = {
  qualify: () => listWin({sign: icon('search'), title: 'A small business magazine', note: 'Example', list: [
    [icon('tick', 20), 'Covers project tools', 'Recent guides in your category', 'Yes', true],
    [icon('tick', 20), 'Authority on real metrics', 'Not judged on DR alone', 'Yes', true],
    [icon('tick', 20), 'Signs of a link farm', 'Paid links on every page', 'None', true]
  ]}),
  pitch: () => win({sign: icon('mail'), title: 'Pitch to an editor', note: 'Example draft', cls: 'draft', body: `<div class="pad"><p class="ask">Comment for your guide to project tools</p><p class="said">Hi, I’m with ReddiReach. I read your guide to project tools for small teams. Could we contribute a comment on what to check before switching from spreadsheets?</p>
    <ul class="ticks"><li>${icon('tick', 16)}Mentions their recent guide</li><li>${icon('tick', 16)}Offers a comment they can use</li><li>${icon('tick', 16)}Says who it’s from</li></ul></div>`}),
  track: () => reportWin({asked: 'Which project tool suits a small team?', list: [['Link to your site', 'Live'], ['Magazine guide cited', 'Yes'], ['Your site cited', 'No']]}, MODELS.chatgpt)
}

export const ADS_STAGES = {
  audience: () => listWin({sign: logo('reddit.svg'), title: 'Subreddits to target', note: 'Example', list: [
    [reddit, 'r/projectmanagement', 'Teams compare tools', 'Target', true],
    [reddit, 'r/smallbusiness', 'Owners ask for software advice', 'Target', true],
    [reddit, 'r/agency', 'Client work and tooling', 'Test'],
    [reddit, 'r/startups', 'Early teams choosing tools', 'Test']
  ]}),
  test: () => listWin({sign: logo('reddit.svg'), title: 'Ad versions in test', note: 'Example', list: [
    [letter('A'), 'Outgrew your spreadsheets?', 'Headline about switching', 'Live', true],
    [letter('B'), 'Compare plans before you switch', 'Headline about pricing', 'Live', true],
    [letter('C'), 'Which plan fits a 10-person team?', 'Headline about team size', 'Live', true]
  ]}),
  report: () => listWin({sign: logo('reddit.svg'), title: 'Ads report', note: 'Example', list: [
    [report, 'Spend', 'Against your monthly budget', 'Reported'],
    [report, 'Clicks', 'By subreddit', 'Reported'],
    [report, 'Recorded conversions', 'From the Reddit Pixel', 'Reported'],
    [report, 'Cost per result', 'By ad version', 'Reported']
  ]})
}

const asked = (id, question) => [logo(MODELS[id][1], 20, MODELS[id][0]), question, MODELS[id][0]]
export const AI_STAGES = {
  prompts: () => listWin({sign: logo('eyes.png', 18, 'AI Peekaboo'), title: 'Buyer questions to track', note: 'Example', list: [
    asked('chatgpt', 'Which project tool suits a small team?'), asked('gemini', 'Is a client portal worth paying for?'),
    asked('perplexity', 'Cheaper per-seat project tools?'), asked('aimode', 'Project tool for a 10-person team')
  ]}),
  sources: () => listWin({sign: icon('link'), title: 'Sources AI reads', note: 'Example', list: [
    [reddit, 'r/smallbusiness thread', 'Reply from YourBrand', 'Posted', true],
    [doc, 'Article on yourbrand.com', 'Answers a buyer question', 'Published', true],
    [logo('schema.png', 20, 'Schema.org'), 'Product page', 'Structured data', 'Added', true]
  ]})
}

const youtube = logo('youtube.svg', 20)
const ask = icon('chat', 20)
const tick = icon('tick', 20)
export const callWin = (list, title = 'Call notes: YourBrand') => listWin({sign: icon('phone'), title, note: 'Example', list: list.map(([what, under]) => [ask, what, under, 'Noted', true])})
export const planWin = (list, title = 'Strategy for YourBrand') => listWin({sign: drawn('target', 18), title, note: 'Example', list: list.map(([mark, what, under, when]) => [mark, what, under, when, when === 'First'])})

export const HOME_STAGES = [
  () => callWin([['Who buys from you', 'Agencies with 5 to 20 people'], ['What they ask first', 'Which tool suits a small team?'], ['What they compare', 'Spreadsheets and larger tools'], ['Where they look', 'Reddit, YouTube, Google and ChatGPT']]),
  () => planWin([[reddit, 'Reddit', 'r/agency and r/smallbusiness', 'First'], [logo('google.svg', 20), 'Google', 'Searches about switching tools', 'First'], [youtube, 'YouTube', 'A walkthrough of the import', 'Next'], [icon('mail', 20), 'Publications', 'Small business magazines', 'Next']]),
  SEO_STAGES.audit, () => draftWin(), SEO_STAGES.build, LINK_STAGES.pitch,
  () => listWin({sign: logo('youtube.svg'), title: 'Videos to plan', note: 'Example', list: [
    [youtube, 'Moving off spreadsheets', 'Answers “Can I import my tasks?”', 'Planned'],
    [youtube, 'How client sharing works', 'Answers “Can clients see progress?”', 'Planned'],
    [youtube, 'Pricing for a team of ten', 'Answers “What does a team pay?”', 'Planned']
  ]}),
  () => citedWin()
]
export const HOME_GROUNDS = ['sand', 'wine', 'azure', 'flare', 'azure', 'tide', 'ruby', 'graphite']

export const CALL_STAGES = {
  reddit: () => callWin([['Who buys from you', 'Agencies with 5 to 20 people'], ['What they post', 'Which tool for client work?'], ['Tools they compare', 'Spreadsheets and larger tools']]),
  saas: () => callWin([['Tools buyers compare', 'Spreadsheets and larger tools'], ['What stops a switch', 'Moving old projects over'], ['Integrations they ask about', 'Calendar and invoicing'], ['Where they ask', 'r/SaaS and r/agency']]),
  ads: () => callWin([['Goal', 'Trial signups'], ['Budget', 'Your monthly ad spend'], ['Buyers to reach', 'Small agency owners'], ['Tracking', 'Reddit Pixel on your site']], 'Campaign brief: YourBrand'),
  reputation: () => callWin([['Threads that worry you', 'A complaint in r/smallbusiness'], ['What support knows', 'Ticket open, fix on the way'], ['Who can reply', 'Your support lead'], ['Details to keep private', 'Account emails and invoices']]),
  subreddits: () => callWin([['What customers ask', 'How to share a project'], ['Who moderates with us', 'Your support lead'], ['Community name', 'r/YourBrand'], ['Rules to start with', 'Be kind, stay on topic, no spam']]),
  youtube: () => callWin([['What buyers want to see', 'The import, step by step'], ['Videos you have', 'Two product demos'], ['Questions left open', 'Can I keep my old projects?'], ['Who appears on camera', 'Your product lead']]),
  seo: () => callWin([['Who buys from you', 'Agencies with 5 to 20 people'], ['Searches that matter', 'project tool for a small team'], ['Pages that sell', 'Pricing and the import guide'], ['What you measure', 'Trial signups from search']], 'Call notes: yourbrand.com'),
  links: () => callWin([['Who buys from you', 'Small agency owners'], ['What they read', 'Small business magazines'], ['Pages worth a link', 'Guides and the pricing page'], ['Topics to pitch', 'Moving off spreadsheets']], 'Call notes')
}
export const PLAN_STAGES = {
  reddit: () => planWin([[reddit, 'r/agency', 'Client work and tooling', 'First'], [reddit, 'r/smallbusiness', 'Owners ask for software advice', 'First'], [reddit, 'r/projectmanagement', 'Teams compare tools', 'Next'], [reddit, 'r/freelance', 'Solo work for clients', 'Next']], 'Communities to join'),
  saas: () => planWin([[reddit, 'Alternatives to a larger tool?', 'r/SaaS', 'First'], [reddit, 'Worth switching from sheets?', 'r/smallbusiness', 'First'], [reddit, 'Which tool imports old projects?', 'r/agency', 'Next']], 'Threads to answer'),
  geo: () => planWin([[reddit, 'r/smallbusiness threads', 'Cited for team-size questions', 'First'], [youtube, 'YouTube walkthroughs', 'Cited for setup questions', 'First'], [doc, 'Software review sites', 'Cited for pricing questions', 'Next'], [icon('mail', 20), 'Small business magazines', 'Cited for buying guides', 'Next']], 'Sources to win'),
  seo: () => planWin([[icon('search', 20), 'project tool for small teams', 'New article', 'First'], [icon('search', 20), 'import tasks from a spreadsheet', 'Help page', 'First'], [icon('search', 20), 'client portal for agencies', 'Update a page', 'Next'], [icon('search', 20), 'per-seat project tool pricing', 'New article', 'Next']], 'Search plan: yourbrand.com'),
  links: () => planWin([[icon('mail', 20), 'Small business magazines', 'Cited for buying guides', 'First'], [icon('mail', 20), 'Software review blogs', 'Cited for comparisons', 'First'], [icon('mail', 20), 'Agency trade newsletters', 'Read by your buyers', 'Next']], 'Target list'),
  youtube: () => listWin({sign: logo('youtube.svg'), title: 'Topics your category is missing', note: 'Example', list: [
    [youtube, 'Importing from spreadsheets', 'No clear video yet', 'Missing'], [youtube, 'Client sharing for agencies', 'Only long webinars', 'Missing'], [youtube, 'Pricing for a team of ten', 'One review channel covers it', 'Covered', true]
  ]}),
  subreddits: () => listWin({sign: logo('reddit.svg'), title: 'Community plan: r/YourBrand', note: 'Example', list: [
    [reddit, 'Purpose', 'Tips and questions from users', 'Agreed', true], [reddit, 'Rules', 'Five, pinned at the top', 'Agreed', true], [reddit, 'Flairs', 'Question, Tip, Update', 'Agreed', true]
  ]})
}
export const REDDIT_STAGES = {
  profile: () => listWin({sign: logo('reddit.svg'), title: 'u/YourBrand', note: 'Example', list: [
    [drawn('user', 20), 'Display name', 'YourBrand', 'Set', true], [doc, 'About', 'Project tool for small teams', 'Set', true], [icon('link', 20), 'Link', 'yourbrand.com', 'Set', true], [ask, 'Posts as', 'Your company', 'Set', true]
  ]}),
  report: () => listWin({sign: report, title: 'Weekly report', note: 'Example', list: [
    [reddit, 'r/agency reply', 'Live link sent', 'Posted', true], [reddit, 'r/smallbusiness post', 'Live link sent', 'Posted', true], [reddit, 'r/projectmanagement reply', 'With you for review', 'Draft'], [report, 'Monthly review', 'What worked', 'Planned']
  ]}),
  saasReply: () => draftWin({question: 'What does it cost to switch from spreadsheets?', said: 'Import your sheet first and check which integrations carry over. Compare that with the hours spreadsheets cost you now.'}),
  saasTrack: () => citedWin(CITED_SOFTWARE)
}
export const REPUTATION_STAGES = {
  watch: () => listWin({sign: logo('reddit.svg'), title: 'New mentions this week', note: 'Example', list: [
    [reddit, 'r/smallbusiness', 'Asks about an export error', 'New'], [reddit, 'r/agency', 'Recommends YourBrand', 'Seen', true], [reddit, 'r/projectmanagement', 'Compares pricing', 'Seen', true]
  ]}),
  facts: () => listWin({sign: tick, title: 'Fact check', note: 'Example', list: [
    [tick, 'What the thread says', 'Exports fail on large projects', 'Checked', true], [tick, 'What support says', 'Fixed in this week’s update', 'Checked', true], [tick, 'What to correct', 'The fix is live', 'Ready', true]
  ]}),
  reply: () => postWin({sub: 'r/smallbusiness', ago: '2 hr. ago', title: 'Anyone else seeing export errors?', replies: [{when: '40 min. ago', text: /* C M3: the reply names the company, never an employee */ 'I’m replying for YourBrand. This week’s update fixes exports on large projects. If it still fails, message the support team.'}]}),
  report: () => listWin({sign: logo('reddit.svg'), title: 'Report to moderators', note: 'Example', list: [
    [reddit, 'A post shares a customer’s email', 'Breaks the rule on personal details', 'Reported'], [reddit, 'Moderators of r/smallbusiness', 'They decide what stays up', 'Waiting']
  ]}),
  track: () => reportWin({asked: 'Is YourBrand reliable for agencies?', list: [['Complaint thread cited', 'No'], ['Help page cited', 'Yes'], ['YourBrand mentioned', 'Yes']]}, MODELS.chatgpt)
}
export const SUBREDDIT_STAGES = {
  launch: () => listWin({sign: logo('reddit.svg'), title: 'Launch checklist', note: 'Example', list: [
    [tick, 'Subreddit created', 'r/YourBrand', 'Done', true], [tick, 'Flairs and filters', 'Question, Tip, Update', 'Done', true], [tick, 'Welcome post', 'Pinned at the top', 'Done', true]
  ]}),
  moderate: () => postWin({sub: 'r/YourBrand', ago: '1 hr. ago', title: 'How do I share one project with a client?', replies: [{when: '20 min. ago', text: 'Open the project, choose Share and add their email. They can view it without a paid seat.'}]}),
  review: () => listWin({sign: report, title: 'Community review', note: 'Example', list: [
    [report, 'Asked most', 'How to share a project', 'Noted'], [report, 'New flair', 'Feature requests', 'Suggested'], [report, 'Rule to add', 'One question per post', 'Suggested']
  ]})
}
export const YOUTUBE_STAGES = {
  plan: () => listWin({sign: logo('youtube.svg'), title: 'Video plan: moving off spreadsheets', note: 'Example', list: [
    [doc, 'Open on a real spreadsheet', 'Viewers see their own setup', '0:00'], [doc, 'Import the tasks', 'Owners and due dates carry over', '0:40'], [doc, 'Show what to enter again', 'The fields that don’t carry over', '1:40'], [doc, 'End on the finished project', 'Tasks, owners and dates in place', '3:10']
  ]}),
  make: () => listWin({sign: logo('youtube.svg'), title: 'Production checklist', note: 'Example', list: [
    [tick, 'Script', 'Written with you', 'Done', true], [tick, 'Screen recording', 'Your product lead', 'Booked'], [tick, 'Edit and captions', 'Scope agreed on the call', 'Next'], [tick, 'Thumbnail', 'Names the question', 'Next']
  ]}),
  titles: () => listWin({sign: logo('youtube.svg'), title: 'Titles and chapters', note: 'Example', list: [
    [drawn('title', 20), 'Title', 'Move off spreadsheets in four steps', 'Written', true], [drawn('list', 20), 'Chapters', 'Your sheet, Import, Check, Done', 'Written', true], [doc, 'Description', 'Answers “Can I import my tasks?”', 'Written', true]
  ]}),
  track: () => videosWin()
}

