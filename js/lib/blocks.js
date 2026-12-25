import { SIGNS, WHY } from '../content/blocks.js'
import { DICT, WORDS } from '../content/course.js'
import gen from '../content/generated.js'
import { shuffle } from './exercises.js'

const rows = (s) => s.trim().split('\n').map((l) => l.split('|'))
const signs = new Map(rows(SIGNS))
const why = new Map(rows(WHY).map((r) => [r[0], { parts: r.length === 3 ? r[1].split(' ') : [...r[0]], text: r.at(-1) }]))
const long = WORDS.filter((w) => [...w.hanzi].length > 1)

/** Bedeutung als Baustein, sonst die des Kursworts */
export const gloss = (zh) => signs.get(zh) ?? DICT.get(zh)?.de
export const explain = (zh) => why.get(zh)?.text

/** Zerlegt ein Wort in die nächstkleineren sinnvollen Teile, jedes mit seiner Aussprache in diesem Wort. */
export function pieces(w) {
  const y = why.get(w.hanzi)
  if (!y) return []
  const erhua = [...w.hanzi].length > w.syls.length
  let at = 0
  return y.parts.map((zh) => {
    const last = erhua && zh.endsWith('儿')
    const n = [...zh].length - (last ? 1 : 0)
    let syls = w.syls.slice(at, at + n)
    at += n
    if (erhua && !last && at === w.syls.length) syls = syls.map((s, i) => (i === n - 1 ? { ...s, base: s.base.replace(/r$/, '') } : s)) // 哪 + 儿
    return { zh, syls, de: gloss(zh) }
  })
}
/** Bestandteile eines einzelnen Zeichens, mit Rolle: sinn oder laut */
export const strokesOf = (c) => gen.parts[c] ?? []

/** Alle Kurswörter mit diesem Baustein */
export const family = (zh) => WORDS.filter((w) => w.hanzi !== zh && w.hanzi.includes(zh))

const readings = new Map()
function note(zh, syls, w) {
  const key = syls.map((s) => s.base + s.tone).join(' ')
  const m = readings.get(zh) ?? new Map()
  m.set(key, { syls, words: [...(m.get(key)?.words ?? []), w] })
  readings.set(zh, m)
}
for (const w of long)
  for (const p of pieces(w)) {
    if (!p.syls.length) continue
    note(p.zh, p.syls, w)
    const cs = [...p.zh]
    if (cs.length > 1 && cs.length === p.syls.length) cs.forEach((c, i) => note(c, [p.syls[i]], w)) // 租 kommt nur in 出租 vor
  }
/** Aussprachen eines Bausteins, die häufigste zuerst; tonlose nur, wenn es keine andere gibt */
export function sounds(zh) {
  const own = DICT.get(zh)
  const all = [...(readings.get(zh)?.values() ?? [])].sort((a, b) => b.words.length - a.words.length).map((r) => r.syls)
  if (own) all.unshift(own.syls)
  const full = all.filter((s) => s.every((x) => x.tone !== 5))
  const seen = new Set()
  return (full.length ? full : all).filter((s) => {
    const k = s.map((x) => x.base + x.tone).join()
    return !seen.has(k) && seen.add(k)
  })
}

/** Silbenaufnahme für ein Zeichen, das allein kein Kurswort ist */
export const syllableOf = (zh) => { const s = sounds(zh)[0]?.[0]; const k = s && s.base + (s.tone === 5 ? 1 : s.tone); return gen.mute?.includes(k) ? null : k }

/** Zeichen, aus denen mindestens drei Kurswörter gebaut sind, die ergiebigsten zuerst */
export const FAMILIES = [...new Set(long.flatMap((w) => [...w.hanzi]))]
  .map((zh) => ({ zh, words: family(zh) }))
  .filter((f) => f.words.length >= 3)
  .sort((a, b) => b.words.length - a.words.length)

const four = (right, pool, text) => {
  const out = [right],
    seen = new Set([text(right)])
  for (const x of shuffle(pool)) {
    if (out.length === 4) break
    if (!seen.has(text(x))) seen.add(text(x)), out.push(x)
  }
  return shuffle(out)
}
/** Übungsrunde: aus Bausteinen auf das Wort schließen und den gemeinsamen Baustein einer Familie deuten */
export function blockRound(level, levelOf) {
  const own = long.filter((w) => levelOf(w) === level && new Set(pieces(w).map((p) => p.zh)).size > 1)
  const guess = shuffle(own).slice(0, 6).map((w) => ({ t: 'block', w, parts: pieces(w), opts: four(w, own, (x) => x.de).map((x) => x.de) }))
  const fams = FAMILIES.filter((f) => gloss(f.zh) && f.words.some((w) => levelOf(w) === level))
  const root = shuffle(fams).slice(0, 4).map((f) => {
    const words = shuffle(f.words.filter((w) => levelOf(w) <= level)).slice(0, 3)
    return { t: 'root', w: { hanzi: f.zh, syls: sounds(f.zh)[0], de: gloss(f.zh) }, words: words.length ? words : f.words.slice(0, 3), opts: four(f, FAMILIES.filter((x) => gloss(x.zh)), (x) => gloss(x.zh)).map((x) => gloss(x.zh)) }
  })
  return shuffle([...guess, ...root])
}

