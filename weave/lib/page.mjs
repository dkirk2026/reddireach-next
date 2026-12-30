import {INDEX, YOUTUBE} from './facts.mjs'
import {faq, footer, hasScript, header, plans} from './parts.mjs'

const end = look => look.finale ? `<div class="finale" data-ending><canvas aria-hidden="true"></canvas>${look.finale}${footer(look.services, look.about, look.example)}</div>` : footer(look.services, look.about, look.example)
const closeInside = look => look.finale ? `<div class="finale" data-ending><canvas aria-hidden="true"></canvas>${look.finale}</div>` : ''
const OG_IMAGE = 'https://www.reddireach.com/og-default.png' /* a look may bring its own (Weave, round 4) */
const social = look => `<meta property="og:type" content="${look.ogType || 'website'}"><meta property="og:site_name" content="ReddiReach"><meta property="og:title" content="${look.title}"><meta property="og:description" content="${look.meta || look.lead}"><meta property="og:url" content="${look.canonical}"><meta property="og:image" content="${look.ogImage || OG_IMAGE}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`

export function page(look) {
  const a = '../assets/'
  return `<!DOCTYPE html>
<html lang="en" data-look="${look.id}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${look.title}</title><meta name="description" content="${look.meta || look.lead}"><meta name="robots" content="noindex">${look.canonical ? `<link rel="canonical" href="${look.canonical}">` : ''}${look.og && look.canonical ? social(look) : ''}
<link rel="icon" href="${a}logos/mark.png"><link rel="stylesheet" href="${a}base.css"><link rel="stylesheet" href="${a}windows.css">${(look.styles || []).map(s => `<link rel="stylesheet" href="${a}${s}.css">`).join('')}<link rel="stylesheet" href="${a}looks/${look.id}.css">
<script>window.INDEX=${JSON.stringify(INDEX)}${look.round >= 2 ? `;window.YOUTUBE=${JSON.stringify(YOUTUBE)}` : ''}</script>${look.lines ? `<script defer src="${a}lines.js"></script>` : ''}<script defer src="${a}share.js"></script><script defer src="${a}site.js"></script>${(look.scripts || []).map(s => `<script defer src="${a}${s}.js"></script>`).join('')}${hasScript(look.id) ? `<script defer src="${a}looks/${look.id}.js"></script>` : ''}${look.schema ? `<script type="application/ld+json">${JSON.stringify(look.schema).replace(/</g, '\\u003c')}</script>` : ''}</head>
<body>${(look.header || header)(look.services)}<main>${look.sections({plans, faq})}${look.closeInMain ? closeInside(look) : ''}</main>${look.closeInMain ? (look.footer || footer)(look.services, look.about, look.example) : end(look)}</body></html>`
}
