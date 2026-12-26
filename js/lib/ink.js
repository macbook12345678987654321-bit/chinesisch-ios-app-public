// Handschrift prüfen: vergleicht frei gezeichnete Striche mit den Mittellinien der Kurszeichen (data/strokes.json).
// Punkte liegen im Feld 1024 × 1024, y nach unten. Lage, Größe und Seitenverhältnis der Zeichnung sind egal.
const N = 12

/** Strich als N Punkte in gleichem Abstand */
export function resample(p) {
  const len = [0]
  for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  const total = len.at(-1)
  if (!total) return Array.from({ length: N }, () => p[0])
  let k = 1
  return Array.from({ length: N }, (_, i) => {
    const at = (total * i) / (N - 1)
    while (k < p.length - 1 && len[k] < at) k++
    const t = (at - len[k - 1]) / (len[k] - len[k - 1] || 1)
    return [p[k - 1][0] + (p[k][0] - p[k - 1][0]) * t, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * t]
  })
}
export const model = (d) => d.medians.map((m) => resample(m.map(([x, y]) => [x, 900 - y])))

const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length
const spread = (v, m) => Math.sqrt(mean(v.map((x) => (x - m) ** 2)))
/** Bringt Striche auf gemeinsame Mitte und Größe */
function norm(strokes) {
  const x = strokes.flatMap((s) => s.map((p) => p[0])), y = strokes.flatMap((s) => s.map((p) => p[1]))
  const mx = mean(x), my = mean(y), sx = spread(x, mx), sy = spread(y, my), s = Math.hypot(sx, sy) || 1
  return { pts: strokes.map((q) => q.map(([a, b]) => [(a - mx) / s, (b - my) / s])), flat: Math.log((sx + s * 0.15) / (sy + s * 0.15)) }
}
const gap = (a, b) => { let s = 0; for (let i = 0; i < N; i++) s += Math.hypot(a[i][0] - b[i][0], a[i][1] - b[i][1]); return s / N }
/** Verschiebt und streckt a in jeder Richtung so, dass es bestmöglich auf b liegt (Streckung höchstens 0,7 bis 1,4). */
function fit(a, b) {
  const out = a.map((s) => s.map(() => [0, 0]))
  for (const k of [0, 1]) {
    const u = a.flatMap((s) => s.map((p) => p[k])), v = b.flatMap((s) => s.map((p) => p[k]))
    const mu = mean(u), mv = mean(v)
    let uv = 0.08 * u.length, uu = 0.08 * u.length
    u.forEach((x, i) => { uv += (x - mu) * (v[i] - mv); uu += (x - mu) ** 2 })
    const f = Math.min(1.4, Math.max(0.7, uv / uu))
    a.forEach((s, i) => s.forEach((p, j) => { out[i][j][k] = (p[k] - mu) * f + mv }))
  }
  return out
}
/** Beste Zuordnung zweier gleich langer Listen (ungarische Methode); liefert je Zeile die Spalte */
export function assign(cost) {
  const n = cost.length, u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), p = Array(n + 1).fill(0), way = Array(n + 1).fill(0)
  for (let i = 1; i <= n; i++) {
    p[0] = i
    let j0 = 0
    const min = Array(n + 1).fill(Infinity), used = Array(n + 1).fill(false)
    do {
      used[j0] = true
      let d = Infinity, j1 = 0
      for (let j = 1; j <= n; j++) {
        if (used[j]) continue
        const c = cost[p[j0] - 1][j - 1] - u[p[j0]] - v[j]
        if (c < min[j]) min[j] = c, way[j] = j0
        if (min[j] < d) d = min[j], j1 = j
      }
      for (let j = 0; j <= n; j++) used[j] ? (u[p[j]] += d, v[j] -= d) : (min[j] -= d)
      j0 = j1
    } while (p[j0])
    while (j0) p[j0] = p[way[j0]], j0 = way[j0]
  }
  const out = Array(n)
  for (let j = 1; j <= n; j++) out[p[j] - 1] = j - 1
  return out
}
/** Abstand bei gleicher Strichzahl und Reihenfolge */
function inOrder(user, tmpl) {
  const a = norm(user), b = norm(tmpl), f = fit(a.pts, b.pts)
  const each = f.map((s, i) => gap(s, b.pts[i]))
  return { each, cost: mean(each) + 0.12 * Math.abs(a.flat - b.flat) }
}
const flip = (s) => [...s].reverse()
/** Abstand bei beliebiger Reihenfolge und Richtung. map: Nummer des Vorlagenstrichs je Strich (-1 = überzählig) */
function anyOrder(user, tmpl) {
  const n = Math.max(user.length, tmpl.length), a = norm(user), b = norm(tmpl).pts
  let pts = a.pts, map = [], turned = []
  for (let round = 0; round < 3; round++) {
    const back = []
    const cost = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => {
      if (i >= pts.length || j >= b.length) return 0.8
      const d = gap(pts[i], b[j]), r = gap(flip(pts[i]), b[j]) + 0.12
      if (r < d) back.push(`${i},${j}`)
      return Math.min(d, r)
    }))
    const m = assign(cost)
    map = pts.map((_, i) => (m[i] < b.length ? m[i] : -1))
    turned = map.map((j, i) => back.includes(`${i},${j}`))
    const pairs = map.flatMap((j, i) => (j < 0 ? [] : [i]))
    const src = pairs.map((i) => (turned[i] ? flip(a.pts[i]) : a.pts[i])), dst = pairs.map((i) => b[map[i]]), f = fit(src, dst)
    pts = a.pts.map((s, i) => { const k = pairs.indexOf(i); return k < 0 ? s : turned[i] ? flip(f[k]) : f[k] })
  }
  const each = map.map((j, i) => (j < 0 ? 1 : gap(turned[i] ? flip(pts[i]) : pts[i], b[j])))
  return { map, turned, each, cost: mean(each) }
}

export const LIMIT = { mean: 0.4, stroke: 0.85 }
let cache = null
const models = (data) => (cache?.data === data ? cache : (cache = { data, all: new Map(Object.keys(data).map((c) => [c, model(data[c])])) })).all

/** Zeichen, die zur Zeichnung passen, das ähnlichste zuerst. Geht schon, bevor alle Striche da sind. */
export function suggest(ink, data, n = 6) {
  if (!ink.length) return []
  const user = ink.map(resample), k = user.length, out = []
  for (const [c, m] of models(data)) {
    if (m.length < k) continue
    let { cost } = inOrder(user, m.slice(0, k))
    if (m.length === k && k > 1 && cost > 0.25) cost = Math.min(cost, anyOrder(user, m).cost + 0.08)
    out.push([c, cost + 0.012 * (m.length - k)])
  }
  return out.sort((a, b) => a[1] - b[1]).slice(0, n).map(([c, cost]) => ({ c, cost }))
}

/**
 * Prüft eine Zeichnung gegen das gesuchte Zeichen.
 * ok: erkennbar richtig; order: Reihenfolge stimmt; turned: Zahl falsch herum gezogener Striche;
 * missing/bad: Nummern der fehlenden und der unpassenden Vorlagenstriche; extra: überzählige; other: sieht eher so aus
 */
export function judge(ink, c, data) {
  const user = ink.map(resample), all = models(data), m = all.get(c)
  const straight = user.length === m.length ? inOrder(user, m) : null
  const any = anyOrder(user, m)
  const good = (r) => r.cost < LIMIT.mean && Math.max(...r.each) < LIMIT.stroke
  // Umgestellt gilt nur, wenn eine andere Reihenfolge deutlich besser passt.
  const order = !!straight && (any.map.every((j, i) => j === i) || straight.cost < any.cost + 0.05)
  const same = user.length === m.length
  const mine = straight && good(straight) ? straight.cost : any.cost
  let other = null, best = mine * 0.62
  if (same) for (const [x, t] of all) if (x !== c && t.length === user.length) { const r = inOrder(user, t).cost; if (r < best) best = r, other = x }
  const fits = same && ((straight && good(straight)) || good(any))
  return {
    ok: fits && !other, order, turned: any.turned.filter(Boolean).length, other,
    missing: m.map((_, j) => j).filter((j) => !any.map.includes(j)), extra: any.map.filter((j) => j < 0).length,
    bad: fits ? [] : any.map.filter((j, i) => j >= 0 && any.each[i] >= LIMIT.stroke), cost: mine,
  }
}
/** Legt die Zeichnung über die Vorlage: gleiche Mitte, gleiche Größe */
export function align(ink, d) {
  if (!ink.length) return ink
  const at = (st) => { const p = st.flat(), mx = mean(p.map((q) => q[0])), my = mean(p.map((q) => q[1])); return { mx, my, s: Math.hypot(spread(p.map((q) => q[0]), mx), spread(p.map((q) => q[1]), my)) || 1 } }
  const a = at(ink.map(resample)), b = at(model(d)), f = b.s / a.s
  return ink.map((s) => s.map(([x, y]) => [(x - a.mx) * f + b.mx, (y - a.my) * f + b.my]))
}
/** Folgt ein Strich der Vorlage an Ort und Stelle? 'ok', 'turned' (falsch herum) oder 'off' */
export function follows(stroke, d, i) {
  const a = resample(stroke), b = model(d)[i], there = gap(a, b), back = gap(flip(a), b)
  if (Math.min(there, back) > 115) return 'off'
  return back < there ? 'turned' : 'ok'
}
/** Wo der Strich beginnt */
export const startOf = (d, i) => { const [x, y] = d.medians[i][0]; return [x, 900 - y] }
