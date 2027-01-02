import {logo, icon} from './windows.mjs'
import {figureList} from './site-kit.mjs'

function distribution(view, total) {
  const high = Math.max(...view.rows.map(([, count]) => count))
  const rows = view.rows.map(([label, count]) => {
    const share = (100 * count / total).toFixed(1)
    const width = (100 * count / high).toFixed(2)
    return `<li tabindex="0"><span>${label}</span> <span class="meter"><i style="width:${width}%"></i></span><strong>${count}</strong> <span class="fraction">${share}% of ${total} sign-ups</span></li>`
  })
  return `<div class="distribution ${view.id}"><div><h3>${view.title}</h3><p class="lead">${view.note}</p></div><ol data-signups="${view.id}">${rows.join('')}</ol></div>`
}

export function workflowResults({breakdown, total, activation, visibility}) {
  const options = breakdown.map(({id, label}, index) =>
    `<input type="radio" name="breakdown" id="by-${id}"${index === 0 ? ' checked' : ''}><label for="by-${id}">${label}</label>`)
  const models = visibility.rows.map(([file, label, count]) =>
    `<li class="with">${logo(file, 22)} ${label} <strong>${count}</strong></li>`)
  return `<fieldset class="workflow-chart"><legend>Sign-ups since launch</legend>
    ${options.join('')}
    ${breakdown.map(view => distribution(view, total)).join('')}
  </fieldset>
  <div class="case-sub"><div class="heading"><h3>${activation.title}</h3><p class="lead">${activation.lead}</p></div>
    ${figureList(activation.figures)}</div>
  <div class="case-sub workflow-citations"><div class="heading"><h3 class="with">${logo('eyes.png', 28)}<span>${visibility.title}</span></h3><p class="lead">${visibility.lead}</p></div>
    <ul>${models.join('')}</ul></div>
  <details class="case-detail"><summary>How we counted sign-ups and AI links ${icon('down', 18)}</summary>
    <p class="workflow-note">${activation.note}</p>
    <p class="workflow-note">${visibility.note}</p>
  </details>`
}
