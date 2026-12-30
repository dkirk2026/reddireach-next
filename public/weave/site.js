(function () {
  'use strict'
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const all = (sel, from = document) => [...from.querySelectorAll(sel)]
  const start = (name, fn) => { try { fn() } catch (error) { console.error('[site] ' + name, error) } }
  const whileSeen = (el, fn) => new IntersectionObserver(list => fn(list[list.length - 1].isIntersecting), {threshold: .25}).observe(el)

  start('header', () => {
    const top = document.querySelector('.top'), flies = all('.fly'); if (!top) return
    const mark = () => top.classList.toggle('on', scrollY > 8); addEventListener('scroll', mark, {passive: true}); mark()
    if (flies.length) {
      document.addEventListener('click', e => flies.forEach(fly => { if (!fly.contains(e.target)) fly.open = false }))
      document.addEventListener('keydown', e => { if (e.key === 'Escape') flies.forEach(fly => { fly.open = false }) })
    }
  })
  start('tabs', () => all('[data-tabs]').forEach(box => {
    const tabs = all('[role=tab]', box), turn = Number(box.dataset.turn || 0); let at = 0, timer = null, taken = false
    const ground = box.querySelector('[data-lines]')
    const paintGround = name => { if (!ground || !name || ground.dataset.lines === name) return; ground.classList.replace(ground.dataset.lines + '-tint', name + '-tint'); ground.dataset.lines = name }
    const show = i => { at = i; paintGround(tabs[i].dataset.ground); tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1 }); all('[data-panel]', box).forEach(p => { const on = Number(p.dataset.panel) === i; p.classList.toggle('on', on); if (p.getAttribute('role') === 'tabpanel') p.inert = !on }) }
    const stop = () => { clearInterval(timer); timer = null; box.classList.remove('running') }
    const run = () => { void box.offsetWidth; box.classList.add('running'); timer = setInterval(() => show((at + 1) % tabs.length), turn) }
    const keys = box.querySelector('[role=tablist][aria-orientation=vertical]') ? {ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1} : {ArrowRight: 1, ArrowLeft: -1}
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { taken = true; stop(); show(i) })
      t.addEventListener('keydown', e => { const step = keys[e.key]; if (!step) return; e.preventDefault(); const next = (i + step + tabs.length) % tabs.length; tabs[next].click(); tabs[next].focus() })
    })
    show(0)
    if (document.documentElement.dataset.look === 'weave') ['keydown', 'pointerdown'].forEach(type => document.addEventListener(type, () => { taken = true; stop() }, {once: true, passive: true}))
    if (turn && !calm) whileSeen(box, seen => { stop(); if (seen && !taken) run() })
  }))
  start('progress', () => {
    const boxes = all('[data-progress]').map(el => ({el, parts: all('[data-lit]', el)})); if (!boxes.length) return
    const set = () => boxes.forEach(({el, parts}) => {
      const r = el.getBoundingClientRect(), p = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * .82 - r.top) / (r.height + innerHeight * .28)))
      el.style.setProperty('--p', p.toFixed(4)); parts.forEach((part, i) => part.classList.toggle('on', p >= i / parts.length * .97 + .02))
    })
    let asked = false; const ask = () => { if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; set() }) } }
    addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); set()
  })
  start('industry', () => all('[data-industry]').forEach(box => {
    const pick = box.querySelector('[data-pick]'); if (!pick) return
    const open = pick.querySelector('button'), list = pick.querySelector('ul'), options = all('li', list)
    const toggle = on => { list.hidden = !on; open.setAttribute('aria-expanded', on); if (on) (options.find(o => o.getAttribute('aria-selected') === 'true') || options[0]).focus() }
    const fill = id => {
      const industry = window.INDEX.industries.find(i => i.id === id), video = window.YOUTUBE && window.YOUTUBE.industries.find(i => i.id === id); box.dataset.industry = id
      all('[data-model]', box).forEach(el => { const v = (el.dataset.site === 'youtube' ? video : industry).by[el.dataset.model]; el.style.setProperty('--v', v); const text = el.querySelector('[data-v]'); if (text) text.textContent = Share.percent(v) })
      all('[data-hundred]', box).forEach(el => { const n = Share.lit(industry.by[el.dataset.hundred]); [...el.children].forEach((c, i) => c.classList.toggle('on', i < n)) })
      all('[data-industry-name]', box).forEach(el => { el.textContent = industry.name.toLowerCase() })
      options.forEach(o => o.setAttribute('aria-selected', o.dataset.id === id)); pick.querySelector('[data-pick-name]').textContent = industry.name
    }
    const choose = o => { fill(o.dataset.id); toggle(false); open.focus() }
    open.addEventListener('click', () => toggle(list.hidden))
    options.forEach((o, i) => {
      o.addEventListener('click', () => choose(o))
      o.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(o) } const step = {ArrowDown: 1, ArrowUp: -1}[e.key]; if (step) { e.preventDefault(); options[(i + step + options.length) % options.length].focus() } })
    })
    document.addEventListener('click', e => { if (!pick.contains(e.target)) toggle(false) })
    pick.addEventListener('keydown', e => { if (e.key === 'Escape') { toggle(false); open.focus() } })
  }))
  start('approve', () => all('.draft').forEach(win => {
    const yes = win.querySelector('[data-approve]'), change = win.querySelector('[data-change]'), state = win.querySelector('[data-state]'); if (!yes || !change || !state) return
    yes.addEventListener('click', () => { win.dataset.said = 'yes'; state.textContent = state.dataset.yes || 'Approved. We post it today.' })
    change.addEventListener('click', () => { win.dataset.said = 'change'; state.textContent = 'Back to the writer.' })
  }))
})()
