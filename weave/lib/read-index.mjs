const NAMES = {agency: 'Agencies', dental: 'Dental', education: 'Education', finance: 'Finance', healthcare: 'Healthcare', home: 'Home services', legal: 'Legal', realestate: 'Real estate', retail: 'Retail', saas: 'Software', travel: 'Travel'}
const MODELS = ['chatgpt', 'gemini', 'perplexity', 'aio', 'aimode']

function rowOf(site, rows, table) {
  const row = rows.find(([, name]) => name.split(' ')[0] === site)
  if (!row) throw new Error('No ' + site + ' in the ' + table + ' table')
  return row
}
export function readIndex(raw, site = 'reddit.com') {
  const industries = Object.entries(NAMES).map(([id, name]) => {
    const [rank, , all, ...shares] = rowOf(site, raw[`ai-visibility-index_${id}#0`], id)
    return {id, name, rank: Number(rank), all: parseFloat(all), by: Object.fromEntries(MODELS.map((model, i) => [model, parseFloat(shares[i])]))}
  })
  const [rank, , , all] = rowOf(site, raw['ai-visibility-index#0'], 'overall')
  return {overall: {rank: Number(rank), all: parseFloat(all)}, industries: industries.sort((a, b) => b.all - a.all)}
}
export const topSites = (raw, many) => raw['ai-visibility-index#0'].slice(1, many + 1).map(([, site, type, all]) => ({site, type, all: parseFloat(all)}))
