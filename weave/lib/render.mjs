import {LINKS} from './facts.mjs'
import {page} from './page.mjs'
import {ROUTES} from './routes.mjs'

export function localise(html) {
  const at = html.indexOf('</head>') + 1
  let out = html.slice(at)
  for (const key of Object.keys(ROUTES)) out = out.replaceAll(`href="${LINKS[key]}"`, `href="${ROUTES[key]}"`)
  return html.slice(0, at) + out.replaceAll('href="#pricing"', `href="${ROUTES.pricing}"`)
}
export const render = look => localise(page(look))
