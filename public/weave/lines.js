(function () {
  'use strict'
  const WAYS = {
    flare: {a: ['#8a1f06', '#ee470b', '#ff9558', '#ffe4cc'], b: ['#a3340a', '#ff7429', '#ffbd75', '#fff0d6'], angle: 24, light: .03},
    wine: {a: ['#26060f', '#84202c', '#e4644a', '#ffd0b0'], b: ['#470e1b', '#b23530', '#ff8c5e', '#ffe0c2'], angle: -28, light: .02},
    sand: {a: ['#b05a10', '#f29d3c', '#ffcd88', '#fff1d6'], b: ['#bf4c1a', '#ff8848', '#ffc298', '#ffefe1'], angle: 40, light: .05},
    tide: {a: ['#081c38', '#1f5a9c', '#7fb2e0', '#e4f0fa'], b: ['#0c2a4a', '#3a7fb8', '#a3cfe8', '#eef7fb'], angle: 18, light: .02},
    pale: {a: ['#ffbd9d', '#ffd9c5', '#ffeee4', '#ffffff'], b: ['#ffd9a8', '#ffe9cc', '#fff6ea', '#ffffff'], angle: 26, light: .16},
    graphite: {a: ['#15191e', '#3d4650', '#9ea7b1', '#eef1f4'], b: ['#20262d', '#58636f', '#bcc4cc', '#f6f7f9'], angle: 22, light: .04},
    silver: {a: ['#6b747d', '#a9b1b9', '#dde1e5', '#ffffff'], b: ['#7a838c', '#bdc4ca', '#e9ecef', '#ffffff'], angle: -24, light: .1},
    ruby: {a: ['#3d030c', '#a30b20', '#ef4a55', '#ffd9d6'], b: ['#5c0512', '#c4122a', '#ff7a7a', '#ffe6e2'], angle: 30, light: .03},
    azure: {a: ['#081f5c', '#1f56cf', '#6d9cff', '#e2ecff'], b: ['#0c2f86', '#3a72e6', '#9cbcff', '#eef4ff'], angle: -20, light: .03}
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let still = false
  if (document.documentElement.dataset.look === 'weave') for (const type of ['keydown', 'pointerdown']) addEventListener(type, () => { still = true; document.documentElement.classList.add('still') }, {once: true, passive: true})
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  const tone = way => ({a: way.a.map(rgb), b: way.b.map(rgb), light: way.light})
  const between = (x, y, k) => x + (y - x) * k
  const toward = (from, to, k) => ({a: from.a.map((c, i) => c.map((v, j) => between(v, to.a[i][j], k))), b: from.b.map((c, i) => c.map((v, j) => between(v, to.b[i][j], k))), light: between(from.light, to.light, k)})
  const gradient = way => `linear-gradient(135deg,${way.a[1]},${way.a[2]},${way.b[2]})`
  const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
  const FRAGMENT = `precision highp float;
uniform vec2 res;uniform float time,scale,light,angle,seed,shade;uniform vec3 a[4],b[4];
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float soft2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float slow(vec2 p,float z){float i=floor(z),f=fract(z);f=f*f*(3.-2.*f);return mix(soft2(p+i*17.31),soft2(p+(i+1.)*17.31),f);}
float fold(vec2 d,float n){float z=time*.045+n*7.+seed;return(slow(d/620.+n*31.7+seed,z)+.5*slow(d/400.+n*57.1+seed,z+3.))/1.5;}
vec3 ramp(vec3 r0,vec3 r1,vec3 r2,vec3 r3,float t){t*=3.;return t<1.?mix(r0,r1,t):t<2.?mix(r1,r2,t-1.):mix(r2,r3,t-2.);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),d=(px-res*.5)/scale+vec2(750.,600.);
  float ca=cos(angle),sa=sin(angle),w1=fold(d,1.),w2=fold(d,2.),hue=fold(d,3.);
  float u=d.x*ca+d.y*sa+(w1-.5)*420.,v=-d.x*sa+d.y*ca+(w2-.5)*420.;
  float fine=soft2(vec2((u+time*16.)/228.+seed,v/max(1.74,1.3/scale))),calm=.33+.34*soft2(vec2((u+time*9.)/228.,v/24.));
  float petal=pow(.5+.5*sin(v/96.+(w1-.5)*7.),1.7),far=(v+750.*sa-600.*ca)/330.;
  float t=clamp(.12+petal*.62+(w2-.5)*.5+(mix(calm,fine,exp(-far*far))-.5)*.4+light,0.,1.);
  t*=mix(1.,mix(.27,1.,smoothstep(.28,.54,px.y/res.y)),shade);
  gl_FragColor=vec4(mix(ramp(a[0],a[1],a[2],a[3],t),ramp(b[0],b[1],b[2],b[3],t),clamp((hue-.42)*4.2,0.,1.)),1.);}`

  function painter() {
    const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', {preserveDrawingBuffer: true, antialias: false, alpha: false})
    if (!gl) return null
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { console.error('[lines] ' + gl.getShaderInfoLog(shader)); return null }
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program); gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const at = name => gl.getUniformLocation(program, name)
    const spots = Object.fromEntries(['res', 'time', 'scale', 'light', 'angle', 'seed', 'shade', 'a', 'b'].map(n => [n, at(n)]))
    return function paint(piece) {
      const {width: w, height: h} = piece.canvas, way = piece.way
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      gl.viewport(0, 0, w, h); gl.uniform2f(spots.res, w, h)
      gl.uniform1f(spots.time, piece.time); gl.uniform1f(spots.scale, Math.max(w / 1500, h / 1200)); gl.uniform1f(spots.light, piece.tone.light)
      gl.uniform1f(spots.angle, way.angle * Math.PI / 180); gl.uniform1f(spots.seed, piece.seed); gl.uniform1f(spots.shade, 'shade' in piece.el.dataset ? 1 : 0)
      gl.uniform3fv(spots.a, piece.tone.a.flat()); gl.uniform3fv(spots.b, piece.tone.b.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3)
      piece.ctx.drawImage(canvas, 0, 0)
    }
  }
  const pieces = [], paint = painter()
  let running = false, last = 0
  function fit(piece) {
    const r = piece.el.getBoundingClientRect(); if (!r.width || !r.height) return
    const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2e6 / (r.width * r.height)))
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr)
    if (w === piece.canvas.width && h === piece.canvas.height) return
    piece.canvas.width = w; piece.canvas.height = h; paint(piece)
  }
  function frame(now) {
    const seen = pieces.filter(p => p.seen); if (still || !seen.length || document.hidden) { running = false; return }
    requestAnimationFrame(frame); if (now - last < 32) return
    const gone = Math.min(.1, (now - last) / 1000); last = now
    seen.forEach(p => { p.time += gone; paint(p) })
  }
  const run = () => { if (!running && !calm && !still) { running = true; last = performance.now(); requestAnimationFrame(frame) } }
  function recolour(el, piece) {
    const way = WAYS[el.dataset.lines]
    if (!way) { console.error('[lines] no colour called ' + el.dataset.lines); return }
    el.style.background = gradient(way)
    if (!piece) return
    const from = piece.tone, to = tone(way), start = performance.now()
    const step = now => {
      const k = calm ? 1 : Math.min(1, Math.max(0, (now - start) / 600))
      piece.tone = toward(from, to, k * k * (3 - 2 * k)); paint(piece)
      if (k < 1) piece.blending = requestAnimationFrame(step)
    }
    cancelAnimationFrame(piece.blending); piece.blending = requestAnimationFrame(step)
  }
  document.querySelectorAll('[data-lines]').forEach((el, i) => {
    const way = WAYS[el.dataset.lines]
    if (!way) { console.error('[lines] no colour called ' + el.dataset.lines); return }
    el.style.background = gradient(way)
    const piece = paint ? {el, way, tone: tone(way), seen: false, time: 20 + i * 11, seed: (i * 3.7) % 23, canvas: document.createElement('canvas')} : null
    new MutationObserver(() => recolour(el, piece)).observe(el, {attributeFilter: ['data-lines']})
    if (!piece) return
    piece.ctx = piece.canvas.getContext('2d'); piece.canvas.className = 'lines'; piece.canvas.setAttribute('aria-hidden', 'true')
    pieces.push(piece); el.prepend(piece.canvas); fit(piece)
    new ResizeObserver(() => fit(piece)).observe(el)
    new IntersectionObserver(list => { piece.seen = list[list.length - 1].isIntersecting; if (piece.seen) run() }, {rootMargin: '80px'}).observe(el)
  })
  document.addEventListener('visibilitychange', () => { if (!document.hidden) run() })
})()
