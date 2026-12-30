const MARKS = [['Reddit', 'reddit.svg'], ['YouTube', 'youtube.svg'], ['ChatGPT', 'chatgpt.svg'], ['OpenAI', 'chatgpt.svg'], ['Perplexity', 'perplexity.svg'],
  ['Copilot', 'copilot.svg'], ['LinkedIn', 'linkedin.png'], ['Facebook', 'facebook.svg'], ['Gemini', 'gemini.svg'], ['Claude', 'claude.svg']]
const LABEL = 40
const said = html => html.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, 'x').trim()

export function markName(html) {
  if (/<img /.test(html)) return html
  const hit = MARKS.find(([name]) => new RegExp(`(^|[^A-Za-z])${name}([^A-Za-z]|$)`).test(said(html)))
  if (!hit) return html
  const [name, file] = hit, word = new RegExp(`(^|[^A-Za-z])${name}(?=[^A-Za-z]|$)`)
  let done = false
  return html.split(/(<[^>]+>)/).map(part => {
    if (done || part.startsWith('<') || !word.test(part)) return part
    done = true
    return part.replace(word, (m, before) => `${before}<span class="named-start"><img class="logo" src="../assets/logos/${file}" alt="" width="16" height="16">${name}</span>`)
  }).join('')
}

export function marked(html) {
  if (said(html).length > LABEL) return html
  const done = markName(html)
  if (done === html || said(html).split(/\s+/).length !== 2) return done
  return `<span class="named-start">${done.replace(/<span class="named-start">((?:(?!<\/span>)[\s\S])*)<\/span>/, '$1')}</span>`
}
