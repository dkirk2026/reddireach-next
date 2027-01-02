import {LINKS} from './facts.mjs'
import {WEAVE_LADDER} from './weave-blocks.mjs'
import {livePath} from './routes.mjs'

const LIVE = 'https://www.reddireach.com'
const ORG = {'@type': 'Organization', '@id': LIVE + '/#organization', name: 'ReddiReach', url: LIVE, logo: LIVE + '/icon.png', sameAs: [LINKS.linkedin]}
const provider = {'@id': ORG['@id']}
const crumbs = (name, url) => ({'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: LIVE + '/'}, {'@type': 'ListItem', position: 2, name, item: url}]})
const price = text => text.replace(/[^0-9]/g, '')
const spokes = list => list ? {mainEntity: {'@type': 'ItemList', itemListElement: list.map(([name, file], i) => ({'@type': 'ListItem', position: i + 1, name, url: LIVE + livePath(file)}))}} : {}
const cleanText = html => String(html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/\s+/g, ' ').trim()

export function faqSchema(faqs) {
  if (!Array.isArray(faqs) || !faqs.length) return null
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: cleanText(q),
      acceptedAnswer: {'@type': 'Answer', text: cleanText(a)}
    }))
  }
}

export function schemaFor(kind, page = {}) {
  const url = kind === 'home' ? LIVE + '/' : LIVE + livePath(page.file + '.html')
  const items = {
    home: () => [ORG, {'@type': 'WebSite', '@id': LIVE + '/#website', url: LIVE, name: 'ReddiReach', publisher: provider}],
    service: () => [{'@type': 'Service', name: page.name, serviceType: page.name, url, provider, ...(page.proposed ? {} : {areaServed: 'Worldwide'}), description: page.lead}, crumbs(page.name, url)],
    pricing: () => [{
      '@type': 'OfferCatalog',
      name: 'ReddiReach packages',
      url,
      itemListElement: WEAVE_LADDER.filter(p => p.price.startsWith('$')).map(p => ({
        '@type': 'Offer',
        name: p.name,
        price: price(p.price),
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: price(p.price),
          priceCurrency: 'USD',
          unitText: 'MONTH',
          billingDuration: 1,
          referenceQuantity: {'@type': 'QuantitativeValue', value: 1, unitCode: 'MON'}
        },
        seller: provider
      }))
    }, crumbs('Pricing', url)],
    about: () => [{'@type': 'WebPage', name: page.title, url, about: provider, ...spokes(page.spokes)}, crumbs('About', url)],
    blog: () => [{'@type': 'CollectionPage', name: page.title, url, publisher: provider, ...spokes(page.spokes)}, crumbs('Blog', url)],
    cases: () => [{'@type': 'CollectionPage', name: page.title, url, description: page.meta || page.lead, publisher: provider, ...spokes(page.spokes)}, crumbs('Case Studies', url)],
    article: () => [{'@type': 'Article', headline: page.head, url, description: page.lead, publisher: provider}, {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: LIVE + '/'}, {'@type': 'ListItem', position: 2, name: 'Blog', item: LIVE + '/blog'}, {'@type': 'ListItem', position: 3, name: page.name, item: url}]}],
    post: () => [{'@type': 'BlogPosting', mainEntityOfPage: {'@type': 'WebPage', '@id': url}, url, headline: page.head, description: page.lead, datePublished: page.published, dateModified: page.modified, ...(page.image ? {image: page.image} : {}), ...(page.writer ? {author: {'@type': 'Person', name: page.writer[0], ...(page.writer[1] ? {url: LIVE + '/authors/' + page.writer[1]} : {})}} : {}), publisher: ORG},
      {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: LIVE + '/'}, {'@type': 'ListItem', position: 2, name: 'Blog', item: LIVE + '/blog'}, {'@type': 'ListItem', position: 3, name: page.head, item: url}]}],
    page: () => [{'@type': 'WebPage', name: page.head, url, description: page.lead, publisher: provider}, crumbs(page.head, url)],
    tool: () => [{'@type': 'WebApplication', name: page.name, url, applicationCategory: 'BusinessApplication', isAccessibleForFree: true, offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}, provider}, crumbs(page.name, url)],
    case: () => [
      {'@type': 'WebPage', name: page.head, url, description: page.meta, publisher: provider, about: {'@type': 'Organization', name: page.client}},
      {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: LIVE + '/'}, {'@type': 'ListItem', position: 2, name: 'Case Studies', item: LIVE + '/case-studies'}, {'@type': 'ListItem', position: 3, name: page.name, item: url}]}
    ],
    person: () => [{'@type': 'ProfilePage', url, mainEntity: {'@type': 'Person', name: page.name, jobTitle: page.role, worksFor: provider, sameAs: page.sameAs || []}}, crumbs(page.name, url)]
  }[kind]
  if (!items) throw new Error('No structured data for ' + kind)
  const graph = items()
  const faqNode = faqSchema(page.faqs)
  if (faqNode) graph.push(faqNode)
  return {'@context': 'https://schema.org', '@graph': graph}
}
