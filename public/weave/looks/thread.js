;(function () {
  'use strict'
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let still = false
  if (document.documentElement.dataset.look === 'weave') for (const type of ['keydown', 'pointerdown']) addEventListener(type, () => { still = true }, {once: true, passive: true})
  const EACH = 11
  function trace(ctx, a, b, tall) {
    ctx.moveTo(a.x, a.y)
    if (tall) { const m = (a.y + b.y) / 2; ctx.bezierCurveTo(a.x, m, b.x, m, b.x, b.y) } else { const m = (a.x + b.x) / 2; ctx.bezierCurveTo(m, a.y, m, b.y, b.x, b.y) }
  }
  function at(a, b, t, tall) {
    const s = t * t * (3 - 2 * t), u = 1.5 * t * (1 - t) * (1 - t) + 1.5 * t * t * (1 - t) + t * t * t
    return tall ? {x: a.x + (b.x - a.x) * s, y: a.y + (b.y - a.y) * u} : {x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * s}
  }
  function scene(box, measure) {
    const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d'); let lines = [], tall = false, seen = false, running = false, last = 0
    function fit() {
      const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const spot = el => { const e = el.getBoundingClientRect(); return {l: e.left - r.left, r: e.right - r.left, t: e.top - r.top, b: e.bottom - r.top, x: (e.left + e.right) / 2 - r.left, y: (e.top + e.bottom) / 2 - r.top, h: e.height, w: e.width} }
      const got = measure(spot, r); lines = got.lines; tall = got.tall; draw(performance.now())
    }
    function draw(now) {
      const w = box.clientWidth, h = box.clientHeight; ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,69,0,.36)'; ctx.beginPath(); lines.forEach(l => trace(ctx, l.a, l.b, tall)); ctx.stroke()
      if (calm) return
      ctx.fillStyle = '#ff4500'
      lines.forEach((l, i) => { if (i % 4) return; const t = ((now / 5200 + i * .137) % 1), p = at(l.a, l.b, t, tall); ctx.globalAlpha = Math.sin(t * Math.PI); ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, 7); ctx.fill() }); ctx.globalAlpha = 1
    }
    function frame(now) { if (still || !seen || document.hidden) { running = false; return } requestAnimationFrame(frame); if (now - last < 30) return; last = now; draw(now) }
    const run = () => { if (!running && !calm && !still) { running = true; requestAnimationFrame(frame) } }
    new ResizeObserver(fit).observe(box); new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; if (seen) run() }).observe(box)
    document.addEventListener('visibilitychange', () => { if (!document.hidden) run() }); if (document.fonts) document.fonts.ready.then(fit); fit()
  }
  const flow = document.querySelector('[data-flow]'), ending = document.querySelector('[data-ending]')
  if (flow) scene(flow, spot => {
    const hub = spot(flow.querySelector('[data-hub]')), from = [...flow.querySelectorAll('[data-from]')].map(spot), to = [...flow.querySelectorAll('[data-to]')].map(spot), tall = hub.t > from[0].b, lines = []
    const fan = (list, out) => list.forEach((s, i) => { for (let n = 0; n < EACH; n++) {
      const k = (i * EACH + n + .5) / (list.length * EACH), off = (n - (EACH - 1) / 2)
      const edge = tall ? {x: hub.l + hub.w * (.06 + .88 * k), y: out ? hub.b : hub.t} : {x: out ? hub.r : hub.l, y: hub.t + hub.h * (.08 + .84 * k)}
      const end = tall ? {x: s.x + off * 2.4, y: out ? s.t : s.b} : {x: out ? s.l : s.r, y: s.y + off * 2.4}
      lines.push(out ? {a: edge, b: end} : {a: end, b: edge})
    } })
    fan(from, false); fan(to, true); return {lines, tall}
  })
  if (ending) scene(ending, (spot, r) => {
    const knot = spot(ending.querySelector('[data-knot]')), lines = [], many = 34
    for (let n = 0; n < many; n++) { const y = r.height * (.04 + 1.1 * n / many), k = knot.y + (n / (many - 1) - .5) * knot.h * .62; lines.push({a: {x: -10, y}, b: {x: knot.l, y: k}}, {a: {x: r.width + 10, y}, b: {x: knot.r, y: k}}) }
    return {lines, tall: false}
  })
})()
