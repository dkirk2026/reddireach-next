import {INDEX_RAW} from './data.mjs'
import {readIndex, topSites} from './read-index.mjs'

const site = 'https://www.reddireach.com'
export const LINKS = {
  home: site, book: 'https://calendly.com/kirkco/chat', pricing: site + '/pricing', about: site + '/about', blog: site + '/blog', checklist: site + '/checklist',
  reddit: site + '/services/reddit', ads: site + '/services/advertising', geo: site + '/services/geo', seo: site + '/services/seo', links: site + '/services/link-building',
  youtube: '#youtube', /* the live site has no YouTube page yet, so it leads to the place on this one */
  saas: site + '/industries/saas', reputation: site + '/services/reddit-reputation-management', /* Weave's two newer pages, not live yet */
  subreddits: site + '/services/subreddit-management',
  confluence: site + '/case-studies/confluence-retreats', knew: site + '/case-studies/knew-health', protoface: site + '/case-studies/protoface',
  privacy: site + '/privacy', terms: site + '/terms', cookies: site + '/cookies', shadowban: site + '/tools/reddit-shadowban-checker', linkedin: 'https://www.linkedin.com/company/105312582',
  upwork: 'https://www.upwork.com/freelancers/~01e2623f6cf939bd66', index: 'https://www.aipeekaboo.com/ai-visibility-index', custom: 'mailto:filipe@aipeekaboo.com?subject=ReddiReach%20custom%20plan'
}
export const SERVICES = [
  {id: 'reddit', name: 'Reddit marketing', sign: 'reddit.svg', line: 'Useful replies in the threads buyers read'},
  {id: 'ads', name: 'Reddit advertising', sign: 'reddit.svg', line: 'Paid campaigns for people who are ready to buy'},
  {id: 'geo', name: 'AI search', sign: 'chatgpt.svg', line: 'Get named by ChatGPT, Gemini and Google AI'},
  {id: 'seo', name: 'SEO', sign: 'google.svg', line: 'Rank on Google and feed the answers built on it'},
  {id: 'links', name: 'Link building', sign: null, line: 'Links from the sites AI already trusts'}
]
export const CLIENTS = [['Confluence Retreats', 'confluence-retreats.png', 40], ['Protoface', 'protoface.png', 26], ['Knew Health', 'knew-health.svg', 26], ['Flexzo', 'flexzo.svg', 26]]
export const PARTNER = [
  ['A direct line', 'Questions about ads, policy and accounts get answered by Reddit’s own partner team.'],
  ['Faster help when it matters', 'When an ad sits in review or an account is restricted, we escalate through partner support.'],
  ['Accounts with backing', 'The brand and ad accounts we run are managed through our partnership with Reddit.'],
  ['The partner playbook', 'Campaigns follow Reddit’s partner guidance, so they fit how each subreddit works.']
]
export const PLANS = [
  {name: 'Reddit Growth', price: '$2,000', per: 'a month', line: 'Find out what Reddit can do for you', href: 'book', cta: 'Book a call', has: ['30 posts and comments a month', 'Strategy and target subreddits', 'Branded profile, set up and run', 'Every contribution logged, with its link', 'Weekly report and monthly review', 'AI Peekaboo subscription']},
  {name: 'AI Search Optimization', price: '$5,000', per: 'a month', line: 'Reddit, plus everything AI reads', href: 'book', cta: 'Book a call', best: true, has: ['Everything in Reddit Growth', '8 fact-checked articles a month', 'Technical SEO audit, plus fixes', 'AI visibility and crawler tracking', 'Link building support', 'Slack channel and calls every 2 weeks']},
  {name: 'Custom', price: 'Let’s talk', per: '', line: 'For brands working at full scale', href: 'custom', cta: 'Contact sales', has: ['Unlimited subreddits', 'Unlimited engagements', 'Digital PR mentions', 'Content marketing', 'Custom analytics integration', 'Dedicated account manager']}
]
export const FAQS = [
  ['How long until we see results?', 'Reddit engagement often shows within 4 to 8 weeks. AI answers usually take 3 to 6 months to start picking your brand up.'],
  ['Do you use bots or fake accounts?', 'Never. People on our team write every post and comment, follow each subreddit’s rules, and only say what is true and useful.'],
  ['Which AI assistants do you work on?', 'ChatGPT, Gemini, Perplexity, Google AI Mode and Google AI Overviews. We follow all five with AI Peekaboo, which is part of every plan.'],
  ['Why not do this in-house?', 'You can. It takes people who know each community’s habits and have time to show up every week. Reddit is quick to punish anything that reads like an ad.'],
  ['Is there a minimum contract?', 'Yes, three months. That is long enough to run a real strategy and see what it brings back. You can upgrade at any time.'],
  ['Can you work with our own team?', 'Yes. We often work beside in-house marketers and other agencies, inside the tools and routines they already have.']
]
export const TOOLS = [['reddit.svg', 'Reddit', 'Threads and communities'], ['eyes.png', 'AI Peekaboo', 'AI answers and citations'], ['google.svg', 'Google', 'Where threads rank'], ['gsc.png', 'Search Console', 'Clicks and queries'], ['ga.svg', 'Google Analytics', 'Visits and sign-ups'], ['ahrefs.png', 'Ahrefs', 'Keywords and links'], ['claude.svg', 'Claude', 'Research and routines'], ['apollo.png', 'Apollo.io', 'Link outreach']]
export const MODELS = {chatgpt: ['ChatGPT', 'chatgpt.svg'], gemini: ['Gemini', 'gemini.svg'], perplexity: ['Perplexity', 'perplexity.svg'], aimode: ['AI Mode', 'google.svg'], aio: ['AI Overviews', 'google.svg']}
const RAW = INDEX_RAW
export const INDEX = readIndex(RAW)
export const YOUTUBE = readIndex(RAW, 'youtube.com')
export const TOP_SITES = topSites(RAW, 5)
export const INDEX_NOTE = '113,802 AI answers, 10 Sep to 10 Oct 2026'
export const EXAMPLE = 'YourBrand, its threads and its figures are examples.'
export const EXAMPLE_VIDEOS = 'YourBrand, its threads, videos and figures are examples.'
