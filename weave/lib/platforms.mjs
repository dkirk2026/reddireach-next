import {EXAMPLE_VIDEOS, FAQS, SERVICES, TOP_SITES} from './facts.mjs'

const service = id => SERVICES.find(s => s.id === id)
export const ABOUT = 'The AI search agency for brands that want to be the answer, on Reddit, YouTube, Google and ChatGPT.'
export const ALL_SERVICES = [service('geo'), service('reddit'), {id: 'youtube', name: 'YouTube', sign: 'youtube.svg', line: 'Videos that answer what your buyers ask'}, service('seo'), service('links'), service('ads')]
export const PLATFORMS = {reddit: ['Reddit', 'reddit.svg'], youtube: ['YouTube', 'youtube.svg'], google: ['Google', 'google.svg'], chatgpt: ['ChatGPT', 'chatgpt.svg']}
const question = text => FAQS.find(([q]) => q === text)
export const AI_FAQS = [
  ['How do you get a brand into AI answers?', 'We find the threads, videos and pages AI quotes in your category, then earn you a place in them. AI repeats the names its sources keep mentioning.'],
  ['What do you do on YouTube?', 'We find the videos AI already cites, plan the ones your category is missing, and help you make them. Titles, chapters and descriptions are written so people and AI can both use them.'],
  question('How long until we see results?'), question('Which AI assistants do you work on?'), question('Do you use bots or fake accounts?'), question('Is there a minimum contract?')
]
export const YOUTUBE_PRICE = 'YouTube isn’t part of the two plans yet. Tell us what you need on the call and we’ll price it with you.'
const SITE_LOOK = {'reddit.com': ['Reddit', 'reddit.svg', 'p-reddit'], 'youtube.com': ['YouTube', 'youtube.svg', 'p-youtube'], 'facebook.com': ['Facebook', 'facebook.svg', ''], 'linkedin.com': ['LinkedIn', 'linkedin.png', ''], 'quora.com': ['Quora', 'quora.png', '']}
export const SITES = TOP_SITES.map(({site, type, all}) => ({all, type, name: SITE_LOOK[site][0], file: SITE_LOOK[site][1], colour: SITE_LOOK[site][2]}))
export const SHARED = {round: 2, services: ALL_SERVICES, about: ABOUT, example: EXAMPLE_VIDEOS}
