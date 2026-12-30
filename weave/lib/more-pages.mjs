import {button, faq, heading} from './parts.mjs'
import {escape} from './blog.mjs'
import {LEGAL} from './legal-copy.mjs'
import {POST_FINALE} from './reading-copy.mjs'
import {ROUTES, postFile} from './routes.mjs'
import {SHADOWBAN} from './tool-copy.mjs'
import {base} from './site-kit.mjs'
import {logo} from './windows.mjs'
import {marked} from './marks.mjs'

const READ = {styles: ['reading']}
const fileOf = key => ROUTES[key].replace('.html', '')
const markLabels = html => html.replace(/<(li|h3|h4|a)(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (whole, tag, attrs = '', inner) => `<${tag}${attrs}>${marked(inner)}</${tag}>`)

const published = html => `<!--published-->${html}<!--/published-->`
const legalPage = key => {
  const doc = LEGAL[key]
  return {
    ...base({...READ, file: fileOf(key), kind: 'page', name: doc.head, title: escape(doc.title), meta: escape(doc.meta), head: doc.head, lead: escape(doc.meta), finale: POST_FINALE}),
    sections: () => [
      `<section class="hero"><div class="wrap opening"><p class="eyebrow">Legal</p><h1>${doc.head}</h1><p class="lead">Last updated: ${doc.updated}</p></div></section>`,
      `<section class="part legal-body"><div class="wrap"><article class="article">${published(markLabels(doc.body))}</article></div></section>`
    ].join('\n')
  }
}

const check = ([title, text], i) => `<li><small>${String(i + 1).padStart(2, '0')}</small><div><h3>${marked(title)}</h3><p>${markLabels(text)}</p></div></li>`
const shadowbanPage = () => ({
  ...base({...READ, file: fileOf('shadowban'), kind: 'page', name: SHADOWBAN.name, title: SHADOWBAN.title, meta: SHADOWBAN.meta, head: SHADOWBAN.head, lead: SHADOWBAN.lead, finale: SHADOWBAN.finale}),
  sections: () => [
    `<section class="hero"><div class="wrap opening"><p class="eyebrow with">${logo('reddit.svg', 22)}<span>${SHADOWBAN.name}</span></p><h1>${SHADOWBAN.head}</h1><p class="lead">${SHADOWBAN.lead}</p><div class="actions">${button('Start the checks', '#checks')}</div></div></section>`,
    `<section class="part tool-checks" id="checks"><div class="wrap">${heading(SHADOWBAN.checksTitle, SHADOWBAN.checksLead)}<ol class="check-list">${SHADOWBAN.checks.map(check).join('')}</ol><p class="check-guide">${button(SHADOWBAN.guideLabel, postFile(SHADOWBAN.guide), 'line')}</p></div></section>`,
    faq(SHADOWBAN.faqTitle, SHADOWBAN.faqs)
  ].join('\n')
})

export const missingPage = () => ({
  ...base({...READ, file: fileOf('missing'), name: 'Page not found', title: 'Page not found · ReddiReach', meta: 'This page has moved or never existed.', head: 'We can’t find that page', lead: 'The address may be old or mistyped. The blog, the services and the home page are all still here.', finale: POST_FINALE}),
  canonical: '', hidden: true,
  sections: () => `<section class="hero"><div class="wrap opening"><p class="eyebrow">404</p><h1>We can’t find that page</h1><p class="lead">The address may be old or mistyped. The blog, the services and the home page are all still here.</p><div class="actions">${button('Read the blog', ROUTES.blog)}${button('Go to the home page', ROUTES.home, 'line')}</div></div></section>`
})

export const MORE_PAGES = [legalPage('privacy'), legalPage('terms'), legalPage('cookies'), shadowbanPage(), missingPage()]
