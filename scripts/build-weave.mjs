import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {SITE} from '../weave/lib/site.mjs'
import {liveHtml} from '../weave/lib/live.mjs'
import {livePath} from '../weave/lib/routes.mjs'
import {llmsFull, llmsTxt} from '../weave/lib/llms.mjs'
import weave from '../weave/looks/weave.mjs'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const DRAWN = /^\/blog(\/|$)|^\/authors\/|^\/404$/
const pageFile = path => (path === '/' ? 'home' : path.slice(1).replace(/\//g, '-')) + '.html'

function write(relPath, content) {
  const full = join(ROOT, relPath)
  mkdirSync(dirname(full), {recursive: true})
  writeFileSync(full, content, 'utf8')
}

export function buildWeave(today = new Date().toISOString().slice(0, 10)) {
  const looks = [[weave, '/'], ...SITE.map(look => [look, livePath(look.file + '.html')])]
  const pages = looks
    .filter(([, path]) => !DRAWN.test(path))
    .map(([look, path]) => ({path, file: pageFile(path), html: liveHtml(look)}))

  const listPath = join(ROOT, 'weave/pages.json')
  const prevList = existsSync(listPath) ? JSON.parse(readFileSync(listPath, 'utf8')) : []
  const before = Object.fromEntries(prevList.map(p => {
    const filePath = join(ROOT, 'public/weave/pages', p.file)
    return [p.path, {updated: p.updated, html: existsSync(filePath) ? readFileSync(filePath, 'utf8') : null}]
  }))

  const nextList = pages.map(({path, file, html}) => {
    const was = before[path]
    return {path, file, updated: was && was.updated && was.html === html ? was.updated : today}
  })

  for (const page of pages) {
    if (page.html.includes('\u2014')) {
      throw new Error(`Em dash detected in rendered HTML for ${page.path}`)
    }
    write(join('public/weave/pages', page.file), page.html)
  }

  const llms = llmsTxt()
  const llmsAll = llmsFull()
  if (llms.includes('\u2014') || llmsAll.includes('\u2014')) {
    throw new Error('Em dash detected in llms.txt or llms-full.txt')
  }
  write('public/llms.txt', llms)
  write('public/llms-full.txt', llmsAll)
  write('weave/pages.json', JSON.stringify(nextList, null, 1) + '\n')

  return {pages: pages.length, paths: pages.map(p => p.path)}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const result = buildWeave()
  console.log(`Built ${result.pages} static Weave pages:`, result.paths.join(', '))
}
