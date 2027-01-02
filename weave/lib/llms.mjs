import {FAQS, LINKS} from './facts.mjs'
import {WEAVE_LADDER} from './weave-blocks.mjs'
import {SERVICES, TEAM} from './site-copy.mjs'
import {REPUTATION, SAAS, SUBREDDITS} from './more-copy.mjs'
import {SITE} from './site.mjs'
import {STUDIES} from './case-copy.mjs'
import {AUTHORS} from './reading-copy.mjs'
import {livePath} from './routes.mjs'
import weave from '../looks/weave.mjs'

const LIVE = 'https://www.reddireach.com'
const plain = html => String(html).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
const url = file => LIVE + livePath(file + '.html')
const page = file => SITE.find(p => p.file === file)
const described = (file, name = page(file).name) => `[${plain(name)}](${url(file)}): ${plain(page(file).meta || page(file).lead)}`

const SERVICE_PAGES = [...SERVICES, SAAS, REPUTATION, SUBREDDITS]
const plan = p => p.price.startsWith('$')
  ? `- ${p.name}: ${p.price} ${p.per}${p.total ? ` (${p.total})` : ''}. ${p.has.map(plain).join('. ')}.`
  : `- ${p.name}: ${p.total || 'scoped on a call'}. ${p.has.map(plain).join('. ')}.`

function head() {
  return [`# ReddiReach`, '', `> ${plain(weave.about)}`, '', plain(weave.meta)].join('\n')
}

function sections() {
  return [
    ['Services', SERVICE_PAGES.map(s => `- ${described(s.file)}`)],
    ['Pricing', [
      ...WEAVE_LADDER.map(plan),
      '- Reddit Advertising: recommended ad spend starts at $1,500 a month paid to Reddit, with flat monthly management quoted by ad volume.',
      '- Subreddit Management: setup and ongoing moderation quoted as a standalone package or add-on; client retains full top-moderator ownership.',
      `- Details: ${url('weave-pricing')}`
    ]],
    ['Case studies', [`- ${described('weave-case-studies', 'All case studies')}`, ...STUDIES.map(study => `- ${described(study.file)}`)]],
    ['Free tools', [
      described('weave-free-audit', 'Free AI visibility audit'),
      described('weave-checklist'),
      described('weave-shadowban-checker', 'Reddit shadowban checker')
    ].map(line => `- ${line}`)],
    ['Team', TEAM.map(t => { const a = AUTHORS.find(x => x.name === t.name); return `- ${t.name}, ${t.role}${a ? `: ${LIVE}/authors/${a.slug}` : ''}` })],
    ['Questions', FAQS.flatMap(([q, a]) => [`Q: ${plain(q)}`, `A: ${plain(a)}`, ''])],
    ['Contact', [`- Free AI visibility audit: ${LINKS.freeAudit}`, `- Book a call: ${LINKS.book}`, `- Blog: ${LIVE}/blog`, `- About: ${url('weave-about')}`]]
  ]
}

const render = list => list.map(([title, lines]) => `## ${title}\n\n${lines.join('\n').trim()}`).join('\n\n')

export const llmsTxt = () => `${head()}\n\n${render(sections())}\n\n## Full reference\n\n${LIVE}/llms-full.txt\n`

export function llmsFull() {
  const services = SERVICE_PAGES.map(s => [`${plain(s.name)} (${url(s.file)})`, [plain(s.lead), '', ...s.faqs.flatMap(([q, a]) => [`Q: ${plain(q)}`, `A: ${plain(a)}`, ''])]])
  return `${head()}\n\n${render(sections())}\n\n${render(services)}\n`
}
