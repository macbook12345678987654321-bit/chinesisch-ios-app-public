// Tonhöhenverlauf (F0) einer kurzen Aufnahme nach dem YIN-Verfahren. Läuft komplett auf dem Gerät.

const MIN_HZ = 70,
  MAX_HZ = 500,
  THRESHOLD = 0.15,
  LOOSE = 0.6

/** Normierte Differenzfunktion nach YIN: kleine Werte = starke Periodizität bei diesem Abstand. */
function difference(buf, start, size, maxLag) {
  const d = new Float32Array(maxLag + 1)
  let sum = 0
  d[0] = 1
  for (let lag = 1; lag <= maxLag; lag++) {
    let acc = 0
    for (let i = 0; i < size; i++) {
      const x = buf[start + i] - buf[start + i + lag]
      acc += x * x
    }
    sum += acc
    d[lag] = sum ? (acc * lag) / sum : 1
  }
  return d
}

function refine(d, lag, rate) {
  const a = d[lag - 1],
    b = d[lag],
    c = d[lag + 1],
    den = a - 2 * b + c
  return rate / (lag + (den ? (a - c) / (2 * den) : 0))
}

/** Erstes klares Minimum: nur sichere Stellen. */
function confident(d, minLag, rate) {
  for (let lag = minLag; lag < d.length - 1; lag++)
    if (d[lag] < THRESHOLD) {
      while (lag + 1 < d.length - 1 && d[lag + 1] < d[lag]) lag++
      return refine(d, lag, rate)
    }
  return null
}

/** Unsichere Stelle (schneller Abfall, knarrende Stimme): bestes Minimum in der Nähe der Nachbarhöhe. */
function follow(d, near, rate) {
  const lo = Math.max(1, Math.floor(rate / (near * 1.13))),
    hi = Math.min(d.length - 2, Math.ceil(rate / (near / 1.13)))
  let best = -1
  for (let lag = lo; lag <= hi; lag++) if (d[lag] <= d[lag - 1] && d[lag] <= d[lag + 1] && (best < 0 || d[lag] < d[best])) best = lag
  return best > 0 && d[best] < LOOSE ? refine(d, best, rate) : null
}

export function median(a) {
  const s = [...a].sort((x, y) => x - y),
    m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/** Mittelt auf rund 11 kHz herunter: genügt für F0 und spart auf dem Handy viel Rechenzeit. */
function downsample(x, rate) {
  const k = Math.max(1, Math.floor(rate / 11000))
  if (k === 1) return [x, rate]
  const out = new Float32Array(Math.floor(x.length / k))
  for (let i = 0; i < out.length; i++) {
    let s = 0
    for (let j = 0; j < k; j++) s += x[i * k + j]
    out[i] = s / k
  }
  return [out, rate / k]
}

export function contour(samples, sampleRate) {
  const [x, rate] = downsample(samples, sampleRate)
  const size = Math.floor(rate * 0.025),
    hop = Math.floor(rate * 0.01),
    maxLag = Math.floor(rate / MIN_HZ)
  const minLag = Math.floor(rate / MAX_HZ),
    rms = []
  for (let s = 0; s + size + maxLag < x.length; s += hop) {
    let e = 0
    for (let i = 0; i < size; i++) e += x[s + i] ** 2
    rms.push(Math.sqrt(e / size))
  }
  const peak = rms.reduce((a, b) => Math.max(a, b), 0)
  if (peak < 0.005) return null
  const diff = rms.map((r, i) => (r < peak * 0.05 ? null : difference(x, i * hop, size, maxLag)))
  const hz = diff.map((d) => d && confident(d, minLag, rate))
  // Oktavfehler gegenüber dem Median der sicheren Stellen korrigieren
  const sure = hz.filter((h) => h !== null)
  if (!sure.length) return null
  const mid = median(sure)
  hz.forEach((h, i) => {
    if (h) hz[i] = h < mid / 1.8 ? h * 2 : h > mid * 1.9 ? h / 2 : h
  })
  for (let i = 1; i < hz.length; i++) if (!hz[i] && hz[i - 1] && diff[i]) hz[i] = follow(diff[i], hz[i - 1], rate)
  for (let i = hz.length - 2; i >= 0; i--) if (!hz[i] && hz[i + 1] && diff[i]) hz[i] = follow(diff[i], hz[i + 1], rate)

  const voiced = hz.filter((h) => h !== null)
  if (voiced.length < 8) return null
  const med = median(voiced)
  // Oktavsprünge verwerfen und mit gleitendem Median glätten
  const st = hz.map((h) => (h === null ? null : 12 * Math.log2(h / med))).map((s) => (s === null || Math.abs(s) > 14 ? null : s))
  const smooth = st.map((s, i) => {
    if (s === null) return null
    const w = st.slice(Math.max(0, i - 2), i + 3).filter((v) => v !== null)
    return w.length < 3 ? null : median(w)
  })
  const first = smooth.findIndex((s) => s !== null)
  if (first < 0) return null
  let last = smooth.length - 1
  while (smooth[last] === null) last--
  const semis = smooth.slice(first, last + 1)
  const sorted = semis.filter((v) => v !== null).sort((a, b) => a - b)
  if (sorted.length < 8) return null
  const q = (p) => sorted[Math.round(p * (sorted.length - 1))]
  return { semis, range: q(0.95) - q(0.05), medianHz: med }
}
