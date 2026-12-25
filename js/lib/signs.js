import { AS_PART, CHARS, PARTS } from '../content/signs.js'
import { levelOf, WORDS } from '../content/course.js'
import { gloss, shuffled, sounds } from './blocks.js'

const rows = (s) => s.trim().split('\n').map((l) => l.split('|'))
const read = (s) => s.split(' ').filter(Boolean).map((p) => ({ c: [...p][0], role: p.at(-1) }))
const asPart = new Map(rows(AS_PART))

/** „kě“ → { base: 'ke', tone: 3 } */
export function syllable(text) {
  if (!text || text === '-') return null
  const d = text.normalize('NFD')
  const tone = ['\u0304', '\u0301', '\u030c', '\u0300'].findIndex((m) => d.includes(m)) + 1 || 5
  return { base: d.replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC'), tone }
}

const all = new Map()
for (const [c, parts, text] of rows(CHARS)) all.set(c, { c, course: true, de: asPart.get(c) ?? gloss(c), syl: sounds(c)[0]?.[0] ?? null, form: '', parts: read(parts), text })
for (const [c, py, de, form, parts, text] of rows(PARTS)) all.set(c, { c, course: false, de, syl: syllable(py), form, parts: read(parts), text })
export const SIGNS = all
export const sign = (c) => all.get(c)
export const isSign = (c) => all.has(c)

const level = new Map()
for (const w of WORDS) for (const c of w.hanzi) level.set(c, Math.min(level.get(c) ?? 9, levelOf(w)))
export const levelOfSign = (c) => level.get(c)

export const ROLES = { s: 'Bedeutung', k: 'Klang', b: 'Bedeutung + Klang', f: 'nur Form' }
const uses = new Map()
for (const x of all.values())
  if (x.course)
    x.parts.forEach((p, i) => {
      const list = uses.get(p.c) ?? uses.set(p.c, []).get(p.c)
      if (!list.some((u) => u.c === x.c)) list.push({ c: x.c, i, role: p.role })
    })
/** Kurszeichen, in denen dieses Teil steckt; mit Rolle s, k oder f (b zählt zu s und k) */
export const usesOf = (c, role) => (uses.get(c) ?? []).filter((u) => !role || u.role === role || (u.role === 'b' && role !== 'f'))
const ranked = (role) =>
  [...uses.keys()].map((c) => ({ c, in: usesOf(c, role) })).filter((x) => x.in.length > 1).sort((a, b) => b.in.length - a.in.length)
/** Teile, die in mindestens zwei Kurszeichen die Bedeutung zeigen oder den Klang geben */
export const RADICALS = ranked('s')
export const SOUNDS = ranked('k')

/** 水 ↔ 氵: andere Gestalt desselben Zeichens */
export const twins = (c) => {
  const own = [...(sign(c)?.form.match(/(?:Kurzform|Form) von (.*)$/)?.[1] ?? '')].filter((x) => all.has(x))
  return [...new Set([...own, ...[...all.values()].filter((x) => new RegExp(`(?:Kurzform|Form) von .*${c}`).test(x.form)).map((x) => x.c)])]
}

/** Diese Bauteile fehlen in manchen Schriften und werden aus einem Zeichen ausgeschnitten. */
export const isRare = (c) => /[\u2e80-\u2eff\u3400-\u4dbf\u9fa6-\u9fff]|[\u{20000}-\u{3ffff}]/u.test(c)
export const hostOf = (c) => uses.get(c)?.[0]

const spell = (b) => b.replace(/^yu/, 'ü').replace(/^yi/, 'i').replace(/^y/, 'i').replace(/^wu/, 'u').replace(/^w/, 'u').replace(/^([jqx])u/, '$1ü')
const split = (b) => { const [, a, z] = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs]?)(.*)$/.exec(spell(b)); return [a, z] }
const rhyme = (z) => (/^(i|ü)(an|e)$/.test(z) ? z : z.replace(/^[iuü](?=[aeo])/, ''))
/** Wie gut verrät der Klangteil die Aussprache? */
export function likeness(a, b) {
  if (!a || !b) return ''
  if (a.base === b.base) return a.tone === b.tone ? 'klingt gleich' : 'gleiche Silbe, anderer Ton'
  const [ai, az] = split(a.base), [bi, bz] = split(b.base)
  if (rhyme(az) === rhyme(bz)) return 'reimt sich'
  return ai === bi && ai ? 'gleicher Anlaut' : 'heute nur noch entfernt ähnlich'
}

const others = (right, pool, key, n = 3) => {
  const seen = new Set([key(right)]), out = []
  for (const x of shuffled(pool)) {
    if (out.length === n) break
    if (!seen.has(key(x))) seen.add(key(x)), out.push(x)
  }
  return shuffled([right, ...out])
}
/** Übungsrunde zu Radikalen und Klangteilen, mit Zeichen bis zur gewählten Stufe */
export function signRound(lv) {
  const known = (c) => levelOfSign(c) <= lv
  const here = (list) => list.map((x) => ({ ...x, in: x.in.filter((u) => known(u.c)) })).filter((x) => x.in.length > 1)
  const rads = here(RADICALS).filter((x) => !'一二八十'.includes(x.c)) // Zahlen erklären als Teil wenig
  const part = shuffled(rads).slice(0, 4).map((r) => ({ t: 'part', w: sign(r.c), show: shuffled(r.in).slice(0, 3), opts: others(sign(r.c), rads.map((x) => sign(x.c)), (x) => x.de) }))
  const mixed = [...all.values()].filter((x) => x.course && known(x.c) && x.parts.length > 1 && ['s', 'k'].every((r) => x.parts.filter((p) => p.role === r).length === 1) && !x.parts.some((p) => p.role === 'b'))
  const roles = shuffled(mixed).slice(0, 3).map((x, i) => {
    const ask = i % 2 ? 's' : 'k'
    return { t: 'role', w: x, ask, opts: shuffled(x.parts), right: x.parts.find((p) => p.role === ask) }
  })
  const theme = shuffled(rads.filter((r) => r.in.length > 2)).slice(0, 3).map((r) => {
    const family = new Set([r.c, ...twins(r.c)])
    const right = sign(shuffled(r.in)[0].c)
    const pool = [...level.keys()].filter((c) => known(c) && !family.has(c) && !contains(c, family)).map(sign)
    return { t: 'theme', w: sign(r.c), right, opts: others(right, pool, (x) => x.c) }
  })
  return shuffled([...part, ...roles, ...theme])
}
const contains = (c, set) => (sign(c)?.parts ?? []).some((p) => set.has(p.c) || contains(p.c, set))
