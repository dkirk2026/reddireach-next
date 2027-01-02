(() => {
  const start = (name, fn) => { try { fn() } catch (e) { console.error('[reading] ' + name + ' failed', e) } }

  start('checklist', () => {
    const root = document.querySelector('[data-checklist]')
    if (!root) return
    const KEY = 'geo-checklist-v2', OLD = 'geo-checklist-v1', boxes = [...root.querySelectorAll('input[data-ck]')]
    let saved = {}
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) { saved = {} }
    try {
      if (localStorage.getItem(OLD) !== null) {
        localStorage.removeItem(OLD)
        const note = root.querySelector('.ck-saved')
        if (note) note.textContent = root.dataset.cleared || 'The checklist has changed since your last visit. Your previous checkmarks have been cleared.'
      }
    } catch (e) { /* no storage, nothing to clear */ }
    const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch (e) { /* private browsing keeps nothing */ } }
    const done = [...root.querySelectorAll('[data-done]')], bar = root.querySelector('[data-bar]'), finish = root.querySelector('[data-finish]'), soft = root.querySelector('[data-soft-nudge]')

    function count() {
      const ticked = boxes.filter(b => b.checked).length
      done.forEach(d => { d.textContent = String(ticked) })
      if (bar) bar.style.width = (ticked / boxes.length) * 100 + '%'
      if (soft) soft.hidden = ticked < 5 || ticked === boxes.length
      if (finish) finish.hidden = ticked !== boxes.length
      root.querySelectorAll('[data-ck-part]').forEach(part => {
        const own = [...part.querySelectorAll('input[data-ck]')], all = own.every(b => b.checked), of = own.filter(b => b.checked).length
        part.classList.toggle('complete', all)
        const tally = root.querySelector(`[data-ck-tally="${part.dataset.ckPart}"]`)
        if (tally) { tally.classList.toggle('complete', all); tally.querySelector('[data-of]').textContent = String(of) }
      })
    }
    boxes.forEach(box => {
      box.checked = Boolean(saved[box.dataset.ck])
      box.addEventListener('change', () => { saved[box.dataset.ck] = box.checked; keep(); count() })
    })

    const lineOf = tick => (tick.querySelector('input').checked ? '[x] ' : '[ ] ') + tick.querySelector('.tick-text').textContent.trim()
    const listOf = part => part.querySelector('h2').textContent.trim() + '\n' + [...part.querySelectorAll('.tick')].map(lineOf).join('\n')
    function said(button, words, cls) {
      const label = button.querySelector('span'), was = label.textContent
      button.classList.add(cls); label.textContent = words
      setTimeout(() => { button.classList.remove(cls); label.textContent = was }, 1600)
    }
    const copied = button => said(button, root.dataset.copied || 'Copied', 'copied')
    const manual = root.querySelector('[data-manual]'), manualText = manual && manual.querySelector('[data-manual-text]')
    let from = null
    function failed(button, text) {
      if (!manual || !manualText) return
      from = button; (button.closest('header') || button).after(manual)
      manualText.value = text; manual.hidden = false; manualText.focus(); manualText.select(); manualText.scrollTop = 0
    }
    const close = manual && manual.querySelector('[data-manual-close]')
    if (close) close.addEventListener('click', () => { manual.hidden = true; if (from) from.focus() })
    function copy(text, button) {
      const fallback = () => {
        const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.append(area); area.select()
        let ok = false
        try { ok = document.execCommand('copy') } catch (e) { ok = false }
        area.remove()
        if (ok) copied(button); else failed(button, text)
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => copied(button), fallback)
      else fallback()
    }
    root.querySelectorAll('[data-copy=section]').forEach(b => b.addEventListener('click', () => copy(listOf(b.closest('[data-ck-part]')), b)))
    const all = root.querySelector('[data-copy=all]')
    if (all) all.addEventListener('click', () => copy(`GEO checklist for AI search\n${boxes.length} checks for your website, content and AI visibility\n\n` + [...root.querySelectorAll('[data-ck-part]')].map(listOf).join('\n\n'), all))
    count()
  })

  start('more', () => {
    document.querySelectorAll('[data-more]').forEach(button => {
      const list = button.closest('.wrap') && button.closest('.wrap').querySelector('[data-more-list]')
      if (!list) return
      list.setAttribute('data-folds', ''); button.closest('.more-row').hidden = false
      button.addEventListener('click', () => {
        const open = !list.hasAttribute('data-unfolded')
        list.toggleAttribute('data-unfolded', open)
        button.setAttribute('aria-expanded', String(open))
        button.textContent = open ? button.dataset.open : button.dataset.shut
        if (!open) list.scrollIntoView({block: 'end', behavior: 'smooth'})
      })
    })
  })

  start('contents', () => {
    const nav = document.querySelector('[data-contents]')
    if (!nav) return
    const links = [...nav.querySelectorAll('a')]
    const heads = links.map(a => document.getElementById(a.getAttribute('href').slice(1)))
    let waiting = false
    function light() {
      waiting = false
      let current = 0
      heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < innerHeight * 0.3) current = i })
      links.forEach((a, i) => a.classList.toggle('on', i === current))
    }
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(light) } }, {passive: true})
    light()
  })
})()
