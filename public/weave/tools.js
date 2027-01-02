(() => {
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

  function initShadowban() {
    const form = document.querySelector('[data-shadowban-form]')
    if (!form) return
    const input = form.querySelector('input[name="username"]')
    const submit = form.querySelector('[data-sb-submit]')
    const box = document.querySelector('[data-sb-result]')
    if (!input || !submit || !box) return

    const cleanName = raw => {
      let s = String(raw || '').trim()
      if (/^\/u\//i.test(s)) s = s.slice(3)
      else if (/^u\//i.test(s)) s = s.slice(2)
      return s
    }

    const OUTCOMES = {
      visible: u => ({
        tone: 'good',
        badge: 'Profile visible',
        title: `u/${u} is publicly visible on Reddit`,
        body: 'Reddit returned a normal public profile when checked while logged out, which means this account does not appear to have a sitewide shadowban. If a specific post got zero views, check step 2 below to see if a subreddit filter removed that individual post.',
        links: [['Explore Reddit marketing', '/services/reddit', 'line'], ['Free AI visibility audit', '/free-audit', 'line']]
      }),
      not_found: u => ({
        tone: 'crit',
        badge: 'Profile not found',
        title: `u/${u} did not return a public Reddit profile`,
        body: 'Reddit returned 404 for this username while logged out. That commonly happens when an account is shadowbanned, misspelled, or deleted. Confirm the spelling, check your Reddit inbox for notices, and file a single appeal if this is your active account.',
        links: [['File a Reddit appeal', 'https://www.reddit.com/appeals', 'main', true], ['Reddit reputation help', '/services/reddit-reputation-management', 'line']]
      }),
      suspended: u => ({
        tone: 'crit',
        badge: 'Account suspended',
        title: `u/${u} is marked suspended by Reddit`,
        body: 'Reddit’s public endpoint reports this account as suspended. Sign in to check your Reddit inbox for the suspension reason and appeal instructions.',
        links: [['File a Reddit appeal', 'https://www.reddit.com/appeals', 'main', true], ['Safe Reddit marketing', '/services/reddit', 'line']]
      }),
      unavailable: u => ({
        tone: 'warn',
        badge: 'Check unavailable',
        title: `Reddit temporarily blocked the lookup for u/${u}`,
        body: 'Reddit rate-limited or blocked the automated profile request, so no account status could be confirmed. Try again in a minute or run the 4-step logged-out private window check right below.',
        links: [['Jump to manual steps', '#checks', 'line'], ['Read shadowban guide', '/blog/shadowbanned-on-reddit-2026-fixes-and-safe-posting-system', 'line']]
      })
    }

    function render(state) {
      box.hidden = false
      box.className = `tool-result tone-${state.tone}`
      box.innerHTML = `<div class="tool-result-top"><span class="status-pill"><i class="dot ${state.tone}"></i>${esc(state.badge)}</span></div>
        <h3>${esc(state.title)}</h3>
        <p>${esc(state.body)}</p>
        ${state.links ? `<div class="actions tool-result-actions">${state.links.map(([label, href, cls, ext]) => `<a class="button ${cls}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`).join('')}</div>` : ''}`
    }

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const name = cleanName(input.value)
      if (!/^[A-Za-z0-9_-]{3,20}$/.test(name)) {
        render({tone: 'warn', badge: 'Check spelling', title: 'Enter a valid Reddit username', body: 'Reddit usernames are 3 to 20 characters using letters, numbers, hyphens, or underscores (with or without u/).'})
        input.focus()
        return
      }
      submit.disabled = true
      const prev = submit.textContent
      submit.textContent = 'Checking...'
      render({tone: 'loading', badge: 'Checking live', title: `Looking up u/${name} on Reddit...`, body: 'Querying Reddit’s public profile endpoint as a logged-out visitor.'})
      try {
        const res = await fetch('/api/shadowban', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({username: name})
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.error) {
          render({tone: 'warn', badge: 'Invalid username', title: 'Enter a valid Reddit username', body: 'Double-check the spelling and try again (3 to 20 letters, digits, hyphens, or underscores).'})
        } else {
          const build = OUTCOMES[data.outcome] || OUTCOMES.unavailable
          render(build(data.username || name))
        }
      } catch (err) {
        render(OUTCOMES.unavailable(name))
      } finally {
        submit.disabled = false
        submit.textContent = prev
      }
    })
  }

  function initAudit() {
    const form = document.querySelector('[data-audit-form]')
    if (!form) return
    const urlInput = form.querySelector('input[name="url"]')
    const emailInput = form.querySelector('input[name="email"]')
    const qInput = form.querySelector('input[name="question"]')
    const submit = form.querySelector('[data-audit-submit]')
    const box = document.querySelector('[data-audit-result]')
    if (!urlInput || !submit || !box) return

    const gradeTone = g => g === 'Strong' ? 'good' : g === 'Moderate' ? 'warn' : 'crit'

    function showError(title, body) {
      box.hidden = false
      box.className = 'tool-result audit-result tone-warn'
      box.innerHTML = `<div class="tool-result-top"><span class="status-pill"><i class="dot warn"></i>Check URL</span></div><h3>${esc(title)}</h3><p>${esc(body)}</p>`
    }

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const rawUrl = (urlInput.value || '').trim()
      if (!rawUrl || !rawUrl.includes('.')) {
        showError('Enter a valid website domain', 'Include your domain name, such as yourcompany.com or https://yourcompany.com.')
        urlInput.focus()
        return
      }
      const email = emailInput ? emailInput.value.trim() : ''
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Check your email address', 'Leave the email field blank for an instant score only, or enter a valid work email.')
        emailInput.focus()
        return
      }
      const question = qInput ? qInput.value.trim() : ''
      submit.disabled = true
      const prev = submit.textContent
      submit.textContent = 'Scoring...'
      box.hidden = false
      box.className = 'tool-result audit-result tone-loading'
      box.innerHTML = '<div class="tool-result-top"><span class="status-pill"><i class="dot loading"></i>Scanning domain</span></div><h3>Checking crawler access, structured data, and AI signals...</h3><p>Fetching your homepage headers, schema markup, and llms.txt availability.</p>'

      try {
        const res = await fetch('/api/visibility', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({url: rawUrl, email, question})
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.error || typeof data.score !== 'number') {
          showError('Could not score that URL', data.error || 'Please verify the website address and try again.')
          return
        }
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {method: 'free_audit', domain: data.domain, score: data.score, grade: data.grade})
        }
        const tone = gradeTone(data.grade)
        const metrics = Array.isArray(data.metrics) ? data.metrics : []
        box.className = `tool-result audit-result tone-${tone}`
        box.innerHTML = `<div class="audit-score-head">
            <div>
              <span class="status-pill"><i class="dot ${tone}"></i>${esc(data.grade)} AI readiness</span>
              <h3>${esc(data.domain)}</h3>
              <p>${esc(data.summary)}</p>
            </div>
            <div class="audit-score-num"><b>${esc(data.score)}</b><span>/ 100</span></div>
          </div>
          <ul class="audit-metrics">${metrics.map(m => `<li><div class="audit-metric-top"><span>${esc(m.label)}</span><b>${esc(m.score)}/100</b></div><div class="audit-bar"><i style="width:${Math.max(4, Math.min(100, Number(m.score) || 0))}%"></i></div></li>`).join('')}</ul>
          ${email ? `<p class="audit-confirm">Saved for partner review: we logged <b>${esc(data.domain)}</b> and <b>${esc(email)}</b> so our team can pull live Reddit threads and AI Peekaboo citation gaps.</p>` : ''}
          <div class="actions tool-result-actions">
            <a class="button main" href="https://calendly.com/kirkco/chat">Book a 15-minute review</a>
            <a class="button line" href="/pricing">Compare plans from $2,000/mo</a>
            <a class="button line" href="/checklist">Open 35-step GEO checklist</a>
          </div>`
      } catch (err) {
        showError('Connection error', 'We could not reach the audit endpoint right now. Please try again in a moment.')
      } finally {
        submit.disabled = false
        submit.textContent = prev
      }
    })
  }

  initShadowban()
  initAudit()
})()
