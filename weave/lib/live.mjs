import {render} from './render.mjs'
import {preparePost} from './blog.mjs'
import {AUTHORS} from './reading-copy.mjs'
import {authorPage, blogPage, postPage} from './reading.mjs'
import {livePath} from './routes.mjs'
import {missingPage} from './more-pages.mjs'

export const GA_ID = 'G-C3W16CY6DX'
export const ASSETS = '/weave/'

export const ANALYTICS = `<script>(function(){var h=location.hostname.toLowerCase();if(h!=='reddireach.com'&&h!=='www.reddireach.com')return;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}var d=u.hostname.toLowerCase();if(d==='calendly.com'||d.endsWith('.calendly.com'))gtag('event','book_call',{link_url:a.getAttribute('href'),page_path:location.pathname})},true)})()</script>`

const NOINDEX = '<meta name="robots" content="noindex">'
const PRELOAD = '<link rel="preload" href="../assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>'
const FIRST_STYLE = '<link rel="stylesheet"'
const PAGE_LINK = /href="(weave(?:-[a-z0-9-]+)?\.html)(#[^"]*)?"/g
const SITE_LINK = /(<a [^>]*href=")https:\/\/(?:www\.)?reddireach\.com(\/[^"]*)?"/g

export function toLive(html, index = true) {
  const at = html.indexOf('</head>')
  const head = (index ? html.slice(0, at).replace(NOINDEX, '') : html.slice(0, at)).replace(FIRST_STYLE, PRELOAD + FIRST_STYLE)
  const top = head + ANALYTICS
  const rest = html.slice(at)
    .replace(PAGE_LINK, (all, file, place) => `href="${livePath(file)}${place || ''}"`)
    .replace(SITE_LINK, (all, start, path) => `${start}${path || '/'}"`)
  return (top + rest).replaceAll('../assets/', ASSETS)
}

export const liveHtml = look => toLive(render(look), !look.hidden)

export const blogHtml = list => liveHtml(blogPage(list.map(preparePost)))

export function postHtml(raw, list) {
  const post = preparePost(raw), posts = list.map(preparePost)
  const all = posts.some(p => p.slug === post.slug) ? posts : [post, ...posts]
  return liveHtml(postPage(post, all))
}

export function authorHtml(slug, list) {
  const writer = AUTHORS.find(a => a.slug === slug)
  return writer ? liveHtml(authorPage(writer, list.map(preparePost))) : null
}

export const notFoundHtml = () => liveHtml(missingPage())

export function notFoundParts() {
  const html = notFoundHtml().replace(ANALYTICS, '')
  const head = html.slice(html.indexOf('<head>') + '<head>'.length, html.indexOf('</head>'))
  const body = html.slice(html.indexOf('<body>') + '<body>'.length, html.indexOf('</body>'))
  return {head: (head.match(/<link [^>]*>|<script[^>]*>[\s\S]*?<\/script>/g) || []).join(''), body}
}
