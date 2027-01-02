import {PLANS} from './facts.mjs'

const [growth, search, custom] = PLANS
export const PACKAGES = [
  {id: 'reddit', name: 'Reddit Growth', on: ['reddit'], price: growth.price, per: growth.per, line: 'Be in the threads AI reads', cta: 'Start Reddit Growth', href: 'book', has: growth.has},
  {id: 'youtube', name: 'YouTube Growth', on: ['youtube'], price: '$2,000', per: 'a month', line: 'Be in the videos AI cites', cta: 'Start YouTube Growth', href: 'book', has: ['Videos AI cites, checked for your name', 'Topics your category is missing', 'Video plans for what buyers ask', 'Script, edit or filming support', 'Titles and chapters AI can read', 'AI Peekaboo subscription']},
  {id: 'search', name: search.name, on: ['reddit', 'google'], price: search.price, per: search.per, line: 'Threads, plus the pages AI reads', cta: 'Start AI Search', href: 'book', best: true, has: search.has},
  {id: 'everything', name: 'Everything', on: ['reddit', 'youtube', 'google'], price: custom.price, per: '', line: 'Every place AI looks', cta: custom.cta, href: custom.href, has: ['Everything in AI Search Optimization', 'YouTube, planned and made with you', 'Unlimited subreddits and engagements', 'Digital PR mentions', 'Custom analytics integration', 'Dedicated account manager']}
]
const climb = (before, rest) => [`Everything in ${before}`, ...rest]
export const LADDER = [
  {id: 'reddit', name: growth.name, on: ['reddit'], price: growth.price, per: growth.per, line: 'Be in the threads AI reads', cta: 'Start Reddit Growth', href: 'book', has: growth.has},
  {id: 'reddit-youtube', name: 'Reddit + YouTube', on: ['reddit', 'youtube'], price: '$2,000', per: 'a month', line: 'Threads, plus the videos AI cites', cta: 'Start YouTube Growth', href: 'book', has: climb(growth.name, ['Videos AI cites, checked for your name', 'Topics your category is missing', 'Video plans for what buyers ask', 'Script, edit or filming support', 'Titles and chapters AI can read'])},
  {id: 'search', name: search.name, on: ['reddit', 'youtube', 'google', 'chatgpt'], price: search.price, per: search.per, line: 'Every place AI looks', cta: 'Start AI Search', href: 'book', best: true, has: climb('Reddit + YouTube', search.has.slice(1))}
]
export const CUSTOM = custom
export const TERMS = 'Reddit Growth and AI Search Optimization have a three-month minimum. YouTube Growth and Custom terms are agreed on kickoff. Every package includes a senior team and AI Peekaboo.'
