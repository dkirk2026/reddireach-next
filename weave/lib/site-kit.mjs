import {sentences} from './round4.mjs'
import {finale} from './weave-parts.mjs'
import {livePath, ogImage} from './routes.mjs'
import {schemaFor} from './schema.mjs'
import weave from '../looks/weave.mjs'

const STYLES = weave.styles
export const base = c => ({...weave, canonical: 'https://www.reddireach.com' + livePath(c.file + '.html'), ogImage: c.ogImage || ogImage(livePath(c.file + '.html')), ogType: c.ogType, schema: c.kind ? schemaFor(c.kind, c) : null, meta: c.meta, styles: [...STYLES, ...(c.styles || [])], scripts: [...weave.scripts, ...(c.scripts || [])], file: c.file, name: c.name, title: c.title, head: c.head, lead: c.lead, finale: finale(...c.finale)})
export const opening = (c, below = '') => `<div class="wrap opening">${c.mark ? `<p class="eyebrow with">${c.mark}<span>${c.name}</span></p>` : ''}<h1>${sentences(c.head)}</h1><p class="lead">${c.lead}</p>${below}</div>`

export {named} from './weave-sections.mjs'
export const figureList = (list, words = false, shared = '') => `<ul class="figures${words ? ' words' : ''}"${shared ? ` data-shared="${shared}"` : ''}>${list.map(([k, v, labelFirst]) => labelFirst ? `<li class="figure"><span>${v}</span><b>${k}</b></li>` : `<li class="figure"><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`
