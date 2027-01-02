import {WEAVE_ABOUT, WEAVE_SERVICES, ask, caseShowcase, clients, hero, pricing, weaveFooter, weaveHeader} from '../lib/weave-blocks.mjs'
import {HOME_GROUNDS, HOME_STAGES, method} from '../lib/weave-method.mjs'
import {cards, kit, places, shift} from '../lib/weave-sections.mjs'
import {DIFFERENT_HOME, HOW_HOME, PLACES_HOME, PLACE_ORDER} from '../lib/sections-copy.mjs'
import {FOURTH} from '../lib/round4.mjs'
import {assistantStrips, finale} from '../lib/weave-parts.mjs'
import {LINKS} from '../lib/facts.mjs'
import {schemaFor} from '../lib/schema.mjs'
import {ogImage} from '../lib/routes.mjs'

const HOW = {title: 'How we work', ground: 'sand', stages: HOW_HOME.map(([name, text], i) => [name, text, HOME_STAGES[i], HOME_GROUNDS[i]])}
const FAQS = [
  ['What does a Reddit and AI search agency do?', 'A Reddit and AI search agency helps buyers find your brand in the Reddit threads, YouTube demos, Google pages, and AI answers they compare before buying. You do not pay per organic click.'],
  ['Do you use bots or fake accounts?', 'No. People on our team write every post and comment, follow each community’s rules, and never buy votes.'],
  ['How long until we see results?', 'We estimate 4 to 8 weeks for early Reddit engagement and 3 to 6 months for AI answers to start mentioning your brand.'],
  ['Which AI assistants do you track?', 'Every plan includes access to AI&nbsp;Peekaboo, which tracks ChatGPT, Claude, Gemini, Perplexity, Google AI Mode, and Google AI Overviews (6+ AI platforms).'],
  ['Do you work with software companies?', 'Yes. As your Reddit marketing agency for SaaS, we answer questions about pricing, alternatives, and switching tools.'],
  ['Is there a minimum contract?', 'Reddit Growth and AI Search Optimization each have a three-month minimum. YouTube Growth and Custom terms are agreed on kickoff. You can upgrade at any time.']
]

const look = {
  ...FOURTH, styles: [...FOURTH.styles, 'site'], id: 'weave', name: 'Weave', font: 'Geist', lines: true, scripts: ['looks/thread'], like: 'Thread, Close-up, Layers, Agent and Relay',
  idea: 'Warm and mostly white. The four places buyers search open the page, and Close-up’s moving colour sits behind the work.',
  canonical: 'https://www.reddireach.com/', ogImage: ogImage('/'), schema: schemaFor('home', {faqs: FAQS}), services: WEAVE_SERVICES, header: weaveHeader, footer: weaveFooter, about: WEAVE_ABOUT, closeInMain: true, og: true,
  title: 'Reddit Marketing & AI Search Agency for Brands',
  meta: 'Reddit marketing and AI search agency earning citations in Reddit threads, YouTube demos, and Google pages quoted by ChatGPT and AI Overviews. From $2,000/mo.',
  head: 'Reddit, YouTube & AI search agency for brands buyers compare',
  lead: 'We earn citations in the Reddit threads, YouTube demos, and Google pages that ChatGPT and AI Overviews quote. Retainers start at $2,000 a month.',
  evidence: ['500+ companies served since 2018', 'AI Peekaboo included on every plan'],
  sections: ({faq}) => `
${hero(look)}
${clients('500+ companies served since 2018.')}
${shift()}
${caseShowcase()}
${method(HOW)}
${ask('Bring a buyer question. We’ll pull live Reddit thread rankings and AI Peekaboo citation data.', ['Free AI audit', LINKS.freeAudit])}
${places(PLACE_ORDER, PLACES_HOME)}
${kit()}
${cards(DIFFERENT_HOME, 'different')}
${pricing('', 'Reddit marketing & AI search pricing', 'Reddit Growth and YouTube Growth cost $2,000 a month each. AI Search Optimization ($5,000 a month) bundles full Reddit Growth, 8 monthly articles, technical SEO, link outreach, AI crawler tracking, and optional YouTube scope set on kickoff. Placement fees are extra. Custom is scoped on a call.')}
${assistantStrips('How often AI answers cite Reddit and YouTube', undefined, 'Of 113,802 AI answers, 17.3% cited Reddit and 11.4% cited YouTube, the two most cited sites in the study.')}
${faq('Questions before you book', FAQS)}`,
  finale: finale('Let’s make sure AI has heard of you', 'Tell us what your buyers ask. We’ll show you where your brand shows up today.', [['Book a call', LINKS.book, 'main'], ['Get a free AI visibility audit', LINKS.freeAudit, 'line']])
}
export default look
