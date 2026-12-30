;(function () {
  'use strict'
  try {
    const box = document.querySelector('.finale'), foot = document.querySelector('footer.on-lines')
    if (!box || !foot) return
    const pull = () => document.documentElement.style.setProperty('--pull', foot.offsetHeight + 36 + 'px')
    new ResizeObserver(pull).observe(foot)
    pull()
  } catch (e) { console.error('[weave] ending failed', e) }
})()
