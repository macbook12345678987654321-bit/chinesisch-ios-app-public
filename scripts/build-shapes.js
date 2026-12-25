// Ordnet jeden Strich eines Kurszeichens seinem Bauteil aus js/content/signs.js zu und schreibt js/content/shapes.js.
// Aufruf: node scripts/build-shapes.js   (nutzt .cache/mmh.txt von build-data.js und data/strokes.json)
import { readFileSync, writeFileSync } from 'node:fs'
import { CHARS } from '../js/content/signs.js'

const strokes = JSON.parse(readFileSync('data/strokes.json', 'utf8'))
const mmh = new Map(readFileSync('.cache/mmh.txt', 'utf8').trim().split('\n').map((l) => JSON.parse(l)).map((e) => [e.character, e]))
// Zeichen, deren Aufbau in der Quelle anders geschnitten ist
const HAND = { 前: '000111122', 同: '001222', 坐: '0011222', 旁: '0000001111', 发: '00112', 尝: '000112222', 丢: '011111', 全: '001111', 算: '00000011111222', 赛: '00000000001111' }
const SAME = { 月: '⺼', 彐: '⺕', 王: '𤣩' }

/** Endstücke der Zerlegung mit ihrem Pfad im Baum */
function leaves(text) {
  const a = [...text]
  let i = 0
  const read = (path) => {
    const c = a[i++]
    if (!/[\u2ff0-\u2fff]/.test(c)) return [{ c, path }]
    return Array.from({ length: '⿲⿳'.includes(c) ? 3 : 2 }, (_, j) => read([...path, j])).flat()
  }
  return read([])
}
const out = {}, bad = []
for (const [c, list] of CHARS.trim().split('\n').map((l) => l.split('|'))) {
  const parts = list.split(' ').filter(Boolean).map((p) => [...p][0])
  if (!parts.length) continue
  const e = mmh.get(c), n = strokes[c].strokes.length
  let map = HAND[c] ? [...HAND[c]].map(Number) : Array(n).fill(-1)
  if (!HAND[c]) {
    const free = leaves(e.decomposition)
    parts.forEach((p, i) => {
      const at = free.findIndex((x) => x.c === p || SAME[x.c] === p)
      if (at < 0) return
      const [leaf] = free.splice(at, 1)
      e.matches.forEach((m, s) => { if (m && leaf.path.every((v, j) => m[j] === v)) map[s] = i })
    })
    const missing = parts.map((_, i) => i).filter((i) => !map.includes(i))
    if (missing.length === 1) map = map.map((x) => (x < 0 ? missing[0] : x))
  }
  if (map.length !== n || map.includes(-1) || parts.some((_, i) => !map.includes(i))) bad.push(`${c} ${map.join('')}`)
  out[c] = map.join('')
}
if (bad.length) throw new Error(`Nicht zugeordnet: ${bad.join(', ')}`)
writeFileSync('js/content/shapes.js', `// Erzeugt von scripts/build-shapes.js: zu jedem Strich die Nummer seines Bauteils.\nexport default ${JSON.stringify(out).replaceAll('",', '",\n')}\n`)
console.log(Object.keys(out).length, 'Zeichen')
