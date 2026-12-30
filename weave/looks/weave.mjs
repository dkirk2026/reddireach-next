import {WEAVE_ABOUT, WEAVE_SERVICES, ask, clients, hero, pricing, weaveFooter, weaveHeader} from '../lib/weave-blocks.mjs'
import {HOME_GROUNDS, HOME_STAGES, method} from '../lib/weave-method.mjs'
import {cards, kit, places, shift} from '../lib/weave-sections.mjs'
import {DIFFERENT_HOME, HOW_HOME, PLACES_HOME, PLACE_ORDER} from '../lib/sections-copy.mjs'
import {FOURTH} from '../lib/round4.mjs'
import {assistantStrips, finale} from '../lib/weave-parts.mjs'
import {LINKS} from '../lib/facts.mjs'
import {schemaFor} from '../lib/schema.mjs'
import {ogImage} from '../lib/routes.mjs'

const HOW = {title: 'How it works', ground: 'sand', stages: HOW_HOME.map(([name, text], i) => [name, text, HOME_STAGES[i], HOME_GROUNDS[i]])}
const FAQS = [
  ['What does an organic search agency do?', 'An organic search agency helps buyers find you through Reddit discussions, YouTube videos, Google results and AI answers. You don’t pay for each organic click.'],
  ['Do you use bots or fake accounts?', 'No. People on our team write every post and comment, follow each community’s rules and never buy votes.'],
  ['How long until we see results?', /* round 3 A line edit 12 */ 'We estimate 4 to 8 weeks for early Reddit engagement and 3 to 6 months for AI answers to start mentioning your brand.'],
  ['Which AI assistants do you track?', 'Our AI Search Optimization plan tracks ChatGPT, Gemini, Perplexity, Google AI Mode and Google AI Overviews. All plans include access to AI&nbsp;Peekaboo.'],
  ['Do you work with software companies?', 'Yes. As your Reddit marketing agency for SaaS, we answer questions about pricing and switching tools.'],
  ['Is there a minimum contract?', 'Reddit Growth and AI Search Optimization run for three months or more. You can upgrade at any time and downgrade at the end of each term.']
]

const look = {
  ...FOURTH, styles: [...FOURTH.styles, 'site'], id: 'weave', name: 'Weave', font: 'Geist', lines: true, scripts: ['looks/thread'], like: 'Thread, Close-up, Layers, Agent and Relay',
  idea: 'Warm and mostly white. The four places buyers search open the page, and Close-up’s moving colour sits behind the work.',
  canonical: 'https://www.reddireach.com/', ogImage: ogImage('/'), schema: schemaFor('home'), services: WEAVE_SERVICES, header: weaveHeader, footer: weaveFooter, about: WEAVE_ABOUT, closeInMain: true, og: true,
  title: 'Organic Search Agency for Reddit, YouTube, Google and AI',
  meta: 'Our organic search agency writes Reddit replies, plans YouTube videos, fixes pages for Google and tracks AI mentions. Plans start at $2,000 a month.',
  head: 'Organic search agency for every place buyers look',
  lead: 'Our organic search agency helps buyers find you on Reddit, YouTube and Google, and tracks what ChatGPT says about you. Plans start at $2,000 a month.',
  evidence: ['500+ companies served since 2018'],
  sections: ({faq}) => `
${hero(look)}
${clients('')}
${shift()}
${method(HOW)}
${ask(/* round 3 A line edits 9 and 10 */ 'Bring a buyer question. We’ll look at which sources AI cites.')}
${assistantStrips('How often AI answers cite Reddit and YouTube', undefined, /* substance pass: the second sentence restated the heading and the industry picker */ 'Of 113,802 AI answers, 17.3% cited Reddit and 11.4% cited YouTube, the two most cited sites in the study.')}
${places(PLACE_ORDER, PLACES_HOME)}
${kit()}
${cards(DIFFERENT_HOME, 'different')}
${pricing('', 'What you get with each plan', /* positioning round 5 A S1: the choice between the plans; link building is linked from the services section (26 Dec 2026); four plans and YouTube's price since 29 Dec 2026 */ 'Reddit Growth and YouTube Growth cost $2,000 a month each. AI Search Optimization, at $5,000 a month, adds articles, technical SEO and AI tracking. If you need a link building agency, the higher plan covers outreach. Placement fees are extra. Custom is priced on a call.')}
${faq('Questions before you book', FAQS)}`,
  finale: finale('Let’s make sure AI has heard of you', 'Tell us what your buyers ask. We’ll show you where your brand shows up today.')
}
export default look
