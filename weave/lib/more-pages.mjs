import {LINKS} from './facts.mjs'
import {button, faq, heading} from './parts.mjs'
import {escape} from './blog.mjs'
import {LEGAL} from './legal-copy.mjs'
import {POST_FINALE} from './reading-copy.mjs'
import {ROUTES, postFile} from './routes.mjs'
import {FREE_AUDIT, SHADOWBAN} from './tool-copy.mjs'
import {base} from './site-kit.mjs'
import {caseShowcase} from './weave-blocks.mjs'
import {drawn} from './weave-help.mjs'
import {icon, logo} from './windows.mjs'

const READ = {styles: ['reading']}
const fileOf = key => ROUTES[key].replace('.html', '')

const published = html => `<!--published-->${html}<!--/published-->`
const legalPage = key => {
  const doc = LEGAL[key]
  return {
    ...base({...READ, file: fileOf(key), kind: 'page', name: doc.head, title: escape(doc.title), meta: escape(doc.meta), head: doc.head, lead: escape(doc.meta), finale: POST_FINALE}),
    sections: () => [
      `<section class="hero"><div class="wrap opening"><p class="eyebrow">Legal</p><h1>${doc.head}</h1><p class="lead">Last updated: ${doc.updated}</p></div></section>`,
      `<section class="part legal-body"><div class="wrap"><article class="article">${published(doc.body)}</article></div></section>`
    ].join('\n')
  }
}

const check = ([title, text], i) => `<li><small>${String(i + 1).padStart(2, '0')}</small><div><h3>${title}</h3><p>${text}</p></div></li>`
const shadowbanPage = () => ({
  ...base({...READ, scripts: ['tools'], file: fileOf('shadowban'), kind: 'tool', faqs: SHADOWBAN.faqs, name: SHADOWBAN.name, title: SHADOWBAN.title, meta: SHADOWBAN.meta, head: SHADOWBAN.head, lead: SHADOWBAN.lead, finale: [SHADOWBAN.finale[0], SHADOWBAN.finale[1], [['Book a strategy call', LINKS.book, 'main'], ['Explore Reddit marketing', LINKS.reddit, 'line'], ['See pricing', LINKS.pricing, 'line']]]}),
  sections: () => [
    `<section class="hero"><div class="wrap opening"><p class="eyebrow with">${logo('reddit.svg', 22)}<span>${SHADOWBAN.name}</span></p><h1>${SHADOWBAN.head}</h1><p class="lead">${SHADOWBAN.lead}</p></div></section>`,
    `<section class="part tool-interactive" id="checker"><div class="wrap tool-shell">
      <div class="tool-card">
        <div class="tool-card-head"><span class="with">${logo('reddit.svg', 20)}<b>Instant Reddit profile check</b></span><span class="tool-badge">No sign-in required</span></div>
        <form class="tool-form" data-shadowban-form novalidate>
          <div class="tool-row">
            <label class="tool-field" for="sb-username">
              <span class="unseen">Reddit username</span>
              <input id="sb-username" name="username" type="text" placeholder="Enter username, e.g. u/yourbrand" autocomplete="off" autocapitalize="none" spellcheck="false" required>
            </label>
            <button type="submit" class="button main" data-sb-submit>Check username</button>
          </div>
          <p class="tool-hint">Checks Reddit’s live public profile endpoint as a logged-out visitor. Nothing is stored.</p>
        </form>
        <div class="tool-result" data-sb-result hidden aria-live="polite"></div>
      </div>
      <div class="tool-links-strip">
        <a class="tool-link-tile" href="${LINKS.reddit}">${logo('reddit.svg', 20)}<span><b>Reddit marketing services</b><small>Rule-compliant posting from $2,000/mo</small></span>${icon('arrow', 16)}</a>
        <a class="tool-link-tile" href="${LINKS.reputation}">${drawn('shield', 20)}<span><b>Reddit reputation management</b><small>Monitor mentions and handle complaints</small></span>${icon('arrow', 16)}</a>
        <a class="tool-link-tile" href="${LINKS.freeAudit}">${logo('eyes.png', 20)}<span><b>Free AI visibility audit</b><small>Score your domain for ChatGPT &amp; Google AI</small></span>${icon('arrow', 16)}</a>
      </div>
    </div></section>`,
    `<section class="part tool-checks wash" id="checks"><div class="wrap">${heading(SHADOWBAN.checksTitle, SHADOWBAN.checksLead)}<ol class="check-list">${SHADOWBAN.checks.map(check).join('')}</ol><div class="actions check-guide">${button(SHADOWBAN.guideLabel, postFile(SHADOWBAN.guide), 'line')}${button('See pricing from $2,000/mo', LINKS.pricing, 'line')}</div></div></section>`,
    faq(SHADOWBAN.faqTitle, SHADOWBAN.faqs)
  ].join('\n')
})

export const freeAuditPage = () => ({
  ...base({...READ, scripts: ['tools'], file: fileOf('freeAudit'), kind: 'tool', faqs: FREE_AUDIT.faqs, name: FREE_AUDIT.name, title: FREE_AUDIT.title, meta: FREE_AUDIT.meta, head: FREE_AUDIT.head, lead: FREE_AUDIT.lead, finale: [FREE_AUDIT.finale[0], FREE_AUDIT.finale[1], [['Book a 15-minute call', LINKS.book, 'main'], ['See pricing from $2,000/mo', LINKS.pricing, 'line'], ['See case studies', LINKS.cases, 'line']]]}),
  sections: () => [
    `<section class="hero"><div class="wrap opening"><p class="eyebrow with">${logo('eyes.png', 20)}<span>${FREE_AUDIT.name}</span></p><h1>${FREE_AUDIT.head}</h1><p class="lead">${FREE_AUDIT.lead}</p></div></section>`,
    `<section class="part tool-interactive" id="audit"><div class="wrap tool-shell">
      <div class="tool-card">
        <div class="tool-card-head"><span class="with">${logo('chatgpt.svg', 18)}${logo('google.svg', 18)}${logo('reddit.svg', 18)}<b>AI visibility scorer</b></span><span class="tool-badge">Takes ~3 seconds</span></div>
        <form class="tool-form audit-form" data-audit-form novalidate>
          <div class="audit-grid">
            <label class="tool-field" for="audit-url">
              <span>Website URL <em>*</em></span>
              <input id="audit-url" name="url" type="url" placeholder="https://yourcompany.com" autocomplete="url" required>
            </label>
            <label class="tool-field" for="audit-email">
              <span>Work email <small>(optional, for manual Reddit &amp; AI Peekaboo teardown)</small></span>
              <input id="audit-email" name="email" type="email" placeholder="you@company.com" autocomplete="email">
            </label>
          </div>
          <label class="tool-field" for="audit-question">
            <span>Top buyer question <small>(optional, e.g. "best project tool for small agencies")</small></span>
            <input id="audit-question" name="question" type="text" placeholder="What do prospects ask ChatGPT or Reddit before choosing you?">
          </label>
          <div class="audit-submit-row">
            <button type="submit" class="button main" data-audit-submit>Check my AI visibility</button>
            <a class="button line" href="${LINKS.book}">Prefer to book a 15-min call?</a>
          </div>
        </form>
        <div class="tool-result audit-result" data-audit-result hidden aria-live="polite"></div>
      </div>
    </div></section>`,
    caseShowcase('What happens once you fix the gaps', 'Verified AI visibility and sign-up outcomes across Confluence Retreats, Knew Health, and Protoface.'),
    faq(FREE_AUDIT.faqTitle, FREE_AUDIT.faqs)
  ].join('\n')
})

export const missingPage = () => ({
  ...base({...READ, file: fileOf('missing'), name: 'Page not found', title: 'Page not found · ReddiReach', meta: 'This page has moved or never existed.', head: 'We can’t find that page', lead: 'The address may be old or mistyped. The blog, case studies, free tools, and services are all still here.', finale: POST_FINALE}),
  canonical: '', hidden: true,
  sections: () => `<section class="hero"><div class="wrap opening"><p class="eyebrow">404</p><h1>We can’t find that page</h1><p class="lead">The address may be old or mistyped. The blog, case studies, free tools, and services are all still here.</p><div class="actions">${button('Read the blog', ROUTES.blog)}${button('Go to the home page', ROUTES.home, 'line')}</div></div></section>`
})

export const MORE_PAGES = [legalPage('privacy'), legalPage('terms'), legalPage('cookies'), shadowbanPage(), freeAuditPage(), missingPage()]
