// Plausibilitätsprüfung: Passt der Tonverlauf der Silbenaufnahmen zum angegebenen Ton? (braucht ffmpeg)
import { spawn } from 'node:child_process'
import { availableParallelism } from 'node:os'
import { readFileSync } from 'node:fs'
import { contour } from '../js/lib/pitch.js'
import { DICT } from '../js/content/course.js'
const gen = (await import('../js/content/generated.js')).default
const load = (f) => JSON.parse(readFileSync(`data/${f}.json`, 'utf8'))
const syl = load('syllables'),
  words = { ...load('words1'), ...load('words2'), ...load('words3') }
const items = [
  ...gen.drill.flatMap((b) => [1, 2, 3, 4].map((t) => [b + t, t, syl[b + t]])),
  ...gen.voice2.map((w) => [w, DICT.get(w).syls[0].tone, words[w]]),
]
const decode = (b64) =>
  new Promise((ok, fail) => {
    const p = spawn('ffmpeg', ['-v', 'error', '-i', 'pipe:0', '-f', 'f32le', '-ac', '1', '-ar', '22050', 'pipe:1']),
      out = []
    p.stdout.on('data', (d) => out.push(d))
    p.on('error', fail)
    p.on('close', () => {
      const r = Buffer.concat(out)
      ok(new Float32Array(r.buffer.slice(r.byteOffset, r.byteOffset + r.length)))
    })
    p.stdin.end(Buffer.from(b64, 'base64'))
  })
const pcm = [],
  step = availableParallelism()
for (let i = 0; i < items.length; i += step) pcm.push(...(await Promise.all(items.slice(i, i + step).map((x) => decode(x[2])))))
const stats = {}
const odd = []
for (const [i, [name, tone]] of items.entries()) {
  const c = contour(pcm[i], 22050)
  if (!c) {
    odd.push(`${name}: kein Verlauf`)
    continue
  }
  const v = c.semis.filter((x) => x !== null),
    n = v.length,
    k = Math.max(2, n >> 3)
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length
  const start = mean(v.slice(k >> 1, k + (k >> 1))),
    end = mean(v.slice(-k)),
    min = Math.min(...v),
    rise = end - start
  const ok = tone === 1 ? c.range < 5 : tone === 2 ? rise > 0 || end - min > 3 : tone === 3 ? start - min > 1.5 : rise < -3
  ;(stats[tone] ??= []).push(ok ? 1 : 0)
  if (!ok) odd.push(`${name} T${tone} rise=${rise.toFixed(1)} range=${c.range.toFixed(1)}`)
}
for (const t in stats) console.log(`Ton ${t}: ${stats[t].reduce((a, b) => a + b, 0)}/${stats[t].length} plausibel`)
console.log(odd.join('\n'))
