// Gizeh, WGS84. Abstände zwischen benachbarten Messpunkten in Metern.
const dx = 26.81, dy = 30.79
const clip = x => Math.max(0, Math.min(1, x))

function dot(a, b) {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i]
  return sum
}

// Alle Profile haben denselben kreisförmigen Ausschnitt. Ihre Symmetrie
// macht sie nach Abzug des Mittelwerts orthogonal zur lokalen Geländeebene.
function detector(width, stride) {
  const rx = Math.floor(0.8 * width / dx)
  const ry = Math.floor(0.8 * width / dy)
  const xs = [], ys = [], offsets = []
  for (let j = -ry; j <= ry; j++) {
    for (let i = -rx; i <= rx; i++) {
      const x = i * dx * 2 / width, y = j * dy * 2 / width
      if (Math.sqrt(x*x + y*y) > 1.6) continue
      xs.push(x)
      ys.push(y)
      offsets.push(i + j * stride)
    }
  }

  const n = offsets.length
  const xx = dot(xs, xs), yy = dot(ys, ys)
  const shapes = [], circles = []
  function model(f) {
    const t = Float64Array.from(xs, (x, i) => f(x, ys[i]))
    const mean = t.reduce((a, b) => a + b, 0) / n
    for (let i = 0; i < n; i++) t[i] -= mean
    const norm = Math.sqrt(dot(t, t))
    for (let i = 0; i < n; i++) t[i] /= norm
    return {t, norm}
  }
  for (const radius of [0.88, 1, 1.13, 1.25, 1.4]) {
    for (const cut of [1, 0.75, 0.5]) {
      circles.push(model((x,y) => clip((1 - Math.hypot(x,y) / radius) / cut)))
    }
    circles.push(model((x,y) => Math.exp(-3 * (x*x + y*y) / (radius*radius))))
  }
  for (let angle = 0; angle < 90; angle += 15) {
    const c = Math.cos(angle * Math.PI / 180), s = Math.sin(angle * Math.PI / 180)
    for (const cut of [1, 0.75, 0.5]) {
      shapes.push(model((x,y) => clip((1 - Math.max(Math.abs(x*c+y*s), Math.abs(y*c-x*s))) / cut)))
    }
  }

  // Cauchy-Schwarz: Kein normiertes Profil kann den Wert des ersten
  // Profils um mehr als seinen Abstand zu diesem Profil übertreffen.
  const first = shapes[0].t
  const bound = Math.max(...shapes.map(({t}) => Math.sqrt(Math.max(0, 2 - 2*dot(t,first)))))
  const data = new Float64Array(n)
  function score(grid, p) {
    let sum = 0, sum2 = 0, sx = 0, sy = 0
    for (let k = 0; k < n; k++) {
      const v = grid[p + offsets[k]]
      data[k] = v
      sum += v
      sum2 += v*v
      sx += v * xs[k]
      sy += v * ys[k]
    }
    const norm = Math.sqrt(Math.max(0, sum2 - sum*sum/n - sx*sx/xx - sy*sy/yy))
    if (norm < 1e-4) return null
    if (dot(data, first)/norm + bound < 0.75 - 1e-9) return 0
    let best = -Infinity, height = 0
    for (const profile of shapes) {
      const projection = dot(data, profile.t)
      if (projection > best) {
        best = projection
        height = projection / profile.norm
      }
    }
    const r = best / norm
    if (r < 0.75 || height < 5) return 0
    let round = 0
    for (const profile of circles) round = Math.max(round, dot(data, profile.t) / norm)
    return r*r - round*round >= 0.02 ? r : 0
  }
  return {rx, ry, score}
}

export function search(grid, width) {
  const {w,h,z} = grid
  const {rx,ry,score} = detector(width,w)
  const hits = [], peaks = []
  let centres = 0
  for (let j = ry; j < h-ry; j++) {
    for (let i = rx; i < w-rx; i++) {
      const r = score(z, i + j*w)
      if (r === null) continue
      centres++
      if (r > 0) hits.push({i,j,r})
    }
  }
  hits.sort((a,b) => b.r - a.r)
  for (const hit of hits) {
    if (!peaks.some(p => Math.hypot((hit.i-p.i)*dx, (hit.j-p.j)*dy) < width/2)) peaks.push(hit)
  }
  return {summary: {width, centres, cells: hits.length, clusters: peaks.length}, peaks}
}

// Ausschnitt um Cheops im 2-m-Raster, auf 450 m verbreitert und
// zwischen 60 m und 120 m über dem Höhenbezug auf [0,1] begrenzt.
function shape(source, kind, x, y) {
  if (kind === 'round') return clip(2 * (1 - Math.hypot(x,y) / (450/Math.sqrt(Math.PI))))
  const r = Math.max(Math.abs(x), Math.abs(y)) / 225
  if (r > 1) return 0
  if (kind === 'square') return clip(2 * (1-r))
  const X = x*230.36/900, Y = y*230.36/900
  const i = Math.round(112.56078632199205 + X*0.999868 - Y*0.01623)
  const j = Math.round(109.79832737473771 + Y*0.999868 + X*0.01623)
  const v = source.z[i + j*source.w]
  return Number.isFinite(v) ? clip((v-60)/60) : 0
}

export function controls(grid, source) {
  const size = 27, mid = 13, {score} = detector(450,size)
  const cases = [0,5,10,20,40,80].map(height => ({height, cheops:0, round:0, square:0}))
  let seed = 1297
  function random() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const px = 17 + 16*col, py = 17 + 16*row
      const ox = (random()-0.5)*dx, oy = (random()-0.5)*dy
      const angle = random()*Math.PI/2, c = Math.cos(angle), s = Math.sin(angle)
      const ground = new Float64Array(size*size)
      for (const kind of ['cheops','round','square']) {
        const sample = new Float64Array(size*size)
        for (let j = -mid; j <= mid; j++) {
          for (let i = -mid; i <= mid; i++) {
            const p = i+mid + (j+mid)*size
            ground[p] = grid.z[px+i + (py+j)*grid.w]
            for (let a = -1; a <= 1; a++) {
              for (let b = -1; b <= 1; b++) {
                const x = i*dx + a*25 - ox, y = j*dy + b*25 - oy
                const weight = (a === 0 ? 2 : 1) * (b === 0 ? 2 : 1) / 16
                sample[p] += weight * shape(source,kind,x*c-y*s,y*c+x*s)
              }
            }
          }
        }
        for (const test of cases) {
          const values = ground.map((v,k) => v + test.height * sample[k])
          if (score(values,mid*size+mid) > 0) test[kind]++
        }
      }
    }
  }
  return cases
}

// Vom höchsten Messpunkt im 110-m-Umkreis bis zum Rand des 300-m-Kreises.
// Ein Weg darf in jede der acht Nachbarzellen führen. Der erreichbare
// Grenzwert entspricht dem höchsten möglichen Tiefpunkt eines solchen Wegs.
export function localDrop({w,h,z}, {i,j}) {
  const distance = p => Math.hypot((p%w-i)*dx, (Math.floor(p/w)-j)*dy)
  if (Math.min(i*dx,(w-i-1)*dx,j*dy,(h-j-1)*dy) < 300) {
    throw Error('Messpunkt zu nah am Rand')
  }
  let top = i + w*j
  for (let p = 0; p < z.length; p++) {
    if (distance(p) <= 110 && z[p] > z[top]) top = p
  }
  const queue = [top], seen = new Set(queue)
  let floor = z[top]
  while (queue.length) {
    queue.sort((a,b) => z[a] - z[b])
    const p = queue.pop()
    floor = Math.min(floor,z[p])
    if (distance(p) >= 300) return z[top] - floor
    for (const delta of [-1,1,-w,w,-w-1,-w+1,w-1,w+1]) {
      const q = p + delta
      if (q < 0 || q >= z.length || Math.abs(q%w-p%w) > 1 || seen.has(q)) continue
      queue.push(q)
      seen.add(q)
    }
  }
  throw Error('Kein durchgehender Weg zum Rand')
}
