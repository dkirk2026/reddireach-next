;(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.Share = make() })(typeof self !== 'undefined' ? self : this, function () {
  const topIn = industries => industries.filter(i => i.rank === 1).length
  const leaders = (reddit, youtube) => reddit.map(({id, name, rank}) => ({id, name, leader: rank === 1 ? 'reddit' : youtube.find(i => i.id === id).rank === 1 ? 'youtube' : 'other'}))
  function ends(industry) {
    const sorted = Object.entries(industry.by).sort((a, b) => a[1] - b[1])
    return {low: sorted[0], high: sorted[sorted.length - 1]}
  }
  const lit = share => Math.round(share)
  const percent = share => share.toFixed(1) + '%'
  const heat = (share, most) => share / most
  return {topIn, leaders, ends, lit, percent, heat}
})
