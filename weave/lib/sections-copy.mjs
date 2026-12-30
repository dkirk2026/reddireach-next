
export const PLACE_SERVICES = {
  reddit: ['Reddit marketing', 'People on our team write posts and replies in the Reddit threads where buyers compare tools.'],
  ads: ['Reddit ads agency', 'We target relevant subreddits, test ad versions and track conversions on a separate ad budget.'],
  subreddits: ['Subreddit management', 'We create your brand’s own subreddit, write its rules and moderate it with your team.'],
  reputation: ['Reddit reputation management', 'We track posts that name your company and help you decide whether and how to reply.'],
  saas: ['Reddit marketing agency for SaaS', 'We answer the pricing and switching questions buyers ask when they compare software tools.'],
  youtube: ['YouTube marketing', 'We plan videos around the questions buyers ask and help you make each one.'],
  seo: ['SEO', 'We fix technical issues and publish fact-checked articles for the searches your buyers make.'],
  links: ['Link building', 'We pitch editors at publications in your industry. Any placement fees are paid on top.'],
  geo: ['AI search optimization', 'We track what ChatGPT, Gemini, Perplexity and Google AI say about you and what they cite.']
}
export const PLACE_ORDER = ['reddit', 'ads', 'subreddits', 'reputation', 'saas', 'youtube', 'seo', 'links', 'geo']
export const PLACES_HOME = {title: 'Our services, by where buyers search', lead: 'Start with Reddit or YouTube, then add SEO and the AI answers buyers read.'}
export const PLACES_MORE = {title: 'Where else buyers can find you', lead: ''}
export const PLACES_ALL = {title: 'Organic search services', lead: ''}

export const TOOLS_USED = [
  ['reddit.svg', 'Reddit', 'Threads and replies'],
  ['ga.svg', 'Google Analytics', 'Visits to your pages'],
  ['gsc.png', 'Google Search Console', 'Rankings and clicks'],
  ['eyes.png', 'AI Peekaboo', 'AI answers and sources'],
  ['subreddit-signals.png', 'Subreddit Signals', 'Threads worth joining'],
  ['youtube.svg', 'YouTube', 'Videos and transcripts'],
  ['google.svg', 'Google', 'Where threads rank'],
  ['ahrefs.png', 'Ahrefs', 'Keywords and links']
]

export const SHIFT = {
  title: 'From ten blue links to one AI answer',
  lead: 'In 2021, buyers compared a page of ads and links. In 2026, they ask AI, and the answer draws on Reddit threads, videos and web pages.',
  before: ['2021', 'Ads, then a list of links'],
  after: ['2026', 'One answer from many sources'],
  query: 'project tool for a small agency',
  ads: [['Project software for growing teams', 'Sponsored'], ['Try a task app free for 30 days', 'Sponsored']],
  results: [['10 best project tools of 2021', 'A software review site'], ['Project management apps compared', 'A tech blog'], ['YourBrand: tasks for small teams', 'yourbrand.com']],
  asked: 'Which project tool should a small agency use?',
  answer: 'Small agencies often need client sharing and simple task lists. In r/agency, YourBrand suggests letting clients view progress before you pick a plan.',
  overview: 'Threads in r/agency and a YouTube walkthrough suggest comparing client sharing, per-seat prices and imports from spreadsheets.',
  video: {title: 'Project tools for small agencies: client sharing compared', chapter: ['2:15', 'Chapter: letting clients see progress'], player: 'Which tool for<br>a small agency?'},
  post: {sub: 'r/agency', ago: '5 hr. ago', title: 'Small agency here. Which project tool did you pick?', text: 'We run six client projects at once and keep losing track of feedback. What made you switch?', reply: 'I’m replying for YourBrand. Share one live project with a client before you choose a plan.'}
}

export const HOW_HOME = [
  ['Talk about your buyers', 'On a call, we learn who buys from you, then map the questions they ask before they choose.'],
  ['Set the strategy', 'We pick the subreddits, searches, videos and publications that matter most, and where to start.'],
  ['Fix the site', 'We audit your site, then fix what stops Google and AI crawlers from reading your pages.'],
  ['Join Reddit threads', 'Our team writes 30 posts and comments a month as your company. No bots, no bought votes.'],
  ['Write the content', 'Each month we publish 8 fact-checked articles on the questions your buyers search for.'],
  ['Earn mentions on other sites', 'We pitch editors at the publications AI answers cite in your category. Placement fees are extra.'],
  ['Plan YouTube videos', 'We plan videos around buyer questions and help you make each one, scoped on a call.'],
  ['Track and optimize', /* review 7: a concrete next step, never "do more of what works" */ 'AI&nbsp;Peekaboo shows which AI answers mention you. Each monthly review plans work around the gaps.']
]

export const DIFFERENT_HOME = {title: 'What makes us different', list: [
  ['On Reddit since 2018', 'We started Reddit marketing in 2018, before AI cited threads, and have served 500+ companies.'],
  ['People write every reply', 'No bots or fake accounts. People on our team write every post and reply as your company, in its voice.'],
  ['AI answers you can check', 'Every plan includes AI&nbsp;Peekaboo, so you can see which AI answers name you and which sources they cite.'],
  ['Part of your team on Slack', 'AI Search Optimization adds a Slack channel, so you reach the people doing your work directly.']
]}

export const WHO = {
  reddit: {title: 'Who Reddit marketing is for', list: [
    ['bag', 'Ecommerce brands', 'Shoppers read Reddit reviews and ask for honest picks before they buy.'],
    ['server', 'SaaS and B2B', 'Buyers compare tools, alternatives and “is it worth it” threads in software subreddits.'],
    ['rocket', 'Challenger brands', 'Newer brands join the threads where bigger competitors already get named.']
  ]},
  ads: {title: 'Who Reddit ads are for', list: [
    ['bag', 'Ecommerce brands', 'Brands that want Reddit ads driving traffic and sales beside their organic Reddit work.'],
    ['server', 'SaaS and B2B', 'Software brands reaching niche subreddits where competitors aren’t bidding yet.'],
    ['rocket', 'Brands launching fast', 'Newer brands that want paid reach now while organic Reddit work builds over time.']
  ]},
  geo: {title: 'Who AI search optimization is for', list: [
    ['server', 'B2B SaaS and tech', 'Software brands whose buyers ask AI to compare tools before they visit.'],
    ['bag', 'Ecommerce brands', 'Consumer brands that want to be named when shoppers ask AI for the best option.'],
    ['grid', 'Multi-brand groups', 'Businesses with many brands that want AI answers to name each one.']
  ]},
  seo: {title: 'Who our SEO work is for', list: [
    ['doc', 'Content-led brands', 'Companies that depend on organic traffic and want rankings that also feed AI answers.'],
    ['briefcase', 'B2B and SaaS', 'Long sales cycles where ranking for high-intent searches brings in new pipeline.'],
    ['pin', 'Local and ecommerce', 'Brands that need technical health, structured data and content that turn searches into sales.']
  ]},
  subreddits: {title: 'Who a brand subreddit is for', list: [
    ['server', 'Software teams', 'Teams whose customers swap tips, ask how-to questions and request features.'],
    ['bag', 'Consumer brands', 'Brands whose fans already post photos, reviews and questions about them.'],
    ['rocket', 'New launches', 'Brands starting a beta or a customer community and wanting one place for it.']
  ]},
  links: {title: 'Who link building is for', list: [
    ['trophy', 'Low-authority brands', 'Companies whose domain authority lags competitors in both search results and AI answers.'],
    ['briefcase', 'SaaS and B2B', 'Software brands that need relevant backlinks to compete for high-intent searches.'],
    ['store', 'Ecommerce stores', 'Stores that need authority and brand mentions to be trusted by Google and AI answers.']
  ]}
}

export const FIGURES = {
  ads: {title: 'What to know before your Reddit ads go live', list: [['$1,500', 'a month minimum ad spend to start your campaigns'], /* in place of the partner figure (27 Dec 2026); the management fee is quoted (OQ5) */ ['Quoted', 'management fee, separate from your monthly ad spend'], ['Tracked', 'targeting, ad versions and conversions, set up for you']], words: true},
  geo: {title: 'What you get on the AI Search plan', list: [['8', 'fact-checked articles a month, written in your brand’s voice'], ['5', 'AI products tracked: ChatGPT, Gemini, Perplexity, AI Mode and AI Overviews'], ['$5,000', 'a month for at least three months, with Reddit Growth included']]},
  seo: {title: 'What a month of SEO work includes', list: [['8 articles', 'a month, built around the searches your buyers make'], ['3 months', 'minimum, the time rankings need to build up'], ['Tracked', 'rankings and clicks in Search Console, mentions in AI&nbsp;Peekaboo']], words: true},
  subreddits: {title: 'What a brand subreddit gives you', list: [['17.3%', 'of AI answers in the AI Visibility Index cited Reddit'], ['Setup', 'a name, rules, flairs and a pinned welcome post'], ['Quoted', 'separately, based on the moderation and posting it needs']], words: true, index: true},
  links: {title: 'What link building with us includes', list: [['Relevant', 'links only from sites in your industry with real authority'], ['Editorial', 'placements earned with useful pitches, never bought from link farms'], ['3 months', 'minimum, the time new links need to show in search']], words: true}
}

export const MONTH = {title: 'What 30 posts and comments a month look like', list: [
  ['2', 'new threads on real buying questions, from reviews to “is it any good?”'],
  ['8', 'community comments in the threads where buyers compare their options'],
  ['20', 'replies from your brand profile, with support, advice and straight answers']
]}

export const APPROACH = {title: /* four plans since 29 Dec 2026 */ 'How the work runs', list: [
  ['A call first', 'We learn who buys from you, what they ask and what they compare.'],
  ['A strategy', 'We pick the communities, searches and sites to work on first.'],
  ['The work', 'We post on Reddit, fix pages and write articles, as your plan covers.'],
  ['Tracking', 'We track how often AI answers mention you and how that changes.']
]}

export const WHY_ABOUT = 'Search has moved to AI, and AI answers draw on the conversations people trust. We help your brand earn its place in them, never bought, botted or faked.'
export const DIFFERENT_ABOUT = {title: 'What makes us different', list: [
  ['Community first', 'We learn each subreddit’s rules before we post, so replies read like a member’s.'],
  ['Built for AI answers', 'We track whether ChatGPT and Google AI mention you, not vanity rankings.'],
  ['One connected service', 'We plan your Reddit, SEO, link building and AI tracking work together.']
]}
export const VALUES = {title: 'How we work', lead: 'The principles behind how we hire, how we work and how we treat each other.', list: [
  ['Authentic over automated', 'No bots and no spam. Trust is the whole strategy, and we protect it.'],
  ['Cut the fluff', 'Real work over status decks: fewer meetings, more progress clients can see.'],
  ['Own it end to end', 'Everyone owns outcomes, not tasks. If it moves AI answers, it’s our job.'],
  ['Remote, flexible hours', 'We hire good people wherever they live and trust them with their hours.'],
  ['Always learning', 'AI search changes every month, so we test what works and share it.'],
  ['No egos', 'Direct feedback, no politics. We’re kind, honest and in it together.']
]}
