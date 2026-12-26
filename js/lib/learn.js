// Aufbau lernen: erst einzelne Zeichen (好 = 女 + 子), dann Wörter daraus (你好 = 你 + 好).
// Gelerntes steht im Lernstand unter lessons: 'z:好' und 'w:你好', jeweils mit dem Tag der letzten Übung.
import { levelOf, WORDS } from '../content/course.js'
import { four, gloss, pieces, shuffled } from './blocks.js'
import { isSign, levelOfSign, sign } from './signs.js'

const keyOf = (x) => (x.c ? `z:${x.c}` : `w:${x.w.hanzi}`)
const has = (done, x) => !!done[keyOf(x)]
const isLong = (w) => [...w.hanzi].length > 1 && pieces(w).length > 0
const charsOf = (w) => [...new Set(w.hanzi)].filter(isSign)

export const signsAt = (lv) => [...new Set(WORDS.flatMap(charsOf))].filter((c) => levelOfSign(c) === lv).map((c) => ({ c }))
export const wordsAt = (lv) => WORDS.filter((w) => levelOf(w) === lv && isLong(w)).map((w) => ({ w }))
export const count = (list, done) => list.filter((x) => has(done, x)).length
/** Noch nicht gelernte Wörter, deren Zeichen alle schon gelernt sind */
export const ready = (lv, done) => wordsAt(lv).filter((x) => !has(done, x) && charsOf(x.w).every((c) => has(done, { c })))

/** Die nächsten Schritte. mode: 'z' nur Zeichen, 'w' nur Wörter, 'zw' erst die Zeichen eines Worts, dann das Wort */
export function nextSteps(lv, mode, done) {
  if (mode === 'z') return signsAt(lv).filter((x) => !has(done, x)).slice(0, 5)
  if (mode === 'w') return [...new Set([...ready(lv, done), ...wordsAt(lv).filter((x) => !has(done, x))].map((x) => x.w))].slice(0, 5).map((w) => ({ w }))
  const out = [], seen = new Set()
  for (const w of WORDS.filter((x) => levelOf(x) === lv)) {
    const signs = charsOf(w).filter((c) => !done[`z:${c}`] && !seen.has(c))
    const word = isLong(w) && !has(done, { w })
    if (!signs.length && !word) continue
    if (out.length && out.length + signs.length + (word ? 1 : 0) > 6) break
    for (const c of signs) seen.add(c), out.push({ c })
    if (word) out.push({ w })
  }
  return out
}

/** Bedeutungen, die sich ein Stichwort teilen, dürfen nicht nebeneinander zur Wahl stehen. */
const senses = (de) => de.replace(/\(.*?\)/g, '').split(/[;,]/).map((x) => x.trim()).filter(Boolean)
export const clash = (a, b) => senses(a).some((x) => senses(b).includes(x))
const within = (c, out = new Set()) => { for (const p of sign(c).parts) if (!out.has(p.c)) out.add(p.c), within(p.c, out); return out }
const card = (c) => ({ hanzi: c, c, syls: sign(c).syl ? [sign(c).syl] : [], de: gloss(c) ?? sign(c).de })
/** Teile, die etwas verraten: Nur mit ihnen lässt sich nach dem Zeichen fragen. */
export const tells = (c) => sign(c).parts.some((p) => p.role !== 'f')

function pickSigns(c, lv, ok) {
  const own = card(c), out = [own]
  const pool = shuffled(WORDS.filter((w) => levelOf(w) <= lv).flatMap(charsOf)).map(card)
  // Zuerst Zeichen, die ein Teil gemeinsam haben: So muss man genau hinsehen.
  const mine = new Set(sign(c).parts.map((p) => p.c))
  const near = pool.filter((x) => sign(x.c).parts.some((p) => mine.has(p.c)))
  const add = (list, max) => { for (const x of list) if (out.length < max && ok(x) && !out.some((o) => o.c === x.c || clash(o.de, x.de))) out.push(x) }
  add(near, 3)
  add(pool, 4)
  return shuffled(out)
}
const gist = (c, lv) => ({ t: 'gist', w: card(c), opts: pickSigns(c, lv, () => true) })
const make = (c, lv) => {
  const parts = tells(c) ? sign(c).parts.map((p) => p.c) : []
  return { t: 'make', w: card(c), opts: pickSigns(c, lv, (x) => { const all = within(x.c).add(x.c); return !parts.length || !parts.every((p) => all.has(p)) }) }
}
const sense = (w, lv) => {
  const pool = wordsAt(lv).map((x) => x.w).filter((x) => !clash(x.de, w.de))
  const simple = new Set(pieces(w).map((p) => p.zh)).size < 2
  const opts = four(w, pool, (x) => x.de)
  return simple ? { t: 'mean', w, opts } : { t: 'block', w, parts: pieces(w), opts: opts.map((x) => x.de) }
}
const join = (w, lv) => {
  const own = [...w.hanzi]
  const more = [...new Set(shuffled(wordsAt(lv).flatMap((x) => [...x.w.hanzi])))].filter((c) => !own.includes(c)).slice(0, own.length > 3 ? 2 : 3)
  return { t: 'join', w, tiles: shuffled([...own, ...more]) }
}

/** Lernrunde: vorstellen, gleich abfragen, am Ende alles noch einmal andersherum */
export function learnRound(steps, lv) {
  const first = [], last = []
  for (const { c, w } of steps) {
    if (c) first.push({ t: 'sign', w: card(c) }, gist(c, lv)), last.push(make(c, lv))
    else first.push({ t: 'intro', w }, sense(w, lv)), last.push(join(w, lv))
  }
  return [...first, ...shuffled(last)]
}
/** Zehn gelernte Zeichen oder Wörter, die am längsten nicht dran waren */
export function oldSteps(lv, mode, done) {
  const all = [...(mode.includes('z') ? signsAt(lv) : []), ...(mode.includes('w') ? wordsAt(lv) : [])].filter((x) => has(done, x))
  return shuffled(all).sort((a, b) => done[keyOf(a)].localeCompare(done[keyOf(b)])).slice(0, 10)
}
export const oldRound = (steps, lv) => steps.map(({ c, w }, i) => (c ? (i % 2 ? gist : make)(c, lv) : (i % 2 ? sense : join)(w, lv)))
export const marked = (lessons, steps, day) => ({ ...lessons, ...Object.fromEntries(steps.map((x) => [keyOf(x), day])) })

// --- Aus dem Kopf schreiben. Stand unter lessons: 's:好' = 'Tag ok' oder 'Tag no' ---
const drawKey = (w) => `s:${w.hanzi}`
export const drawWords = (lv, mode) => WORDS.filter((w) => levelOf(w) === lv && !w.name && mode.includes([...w.hanzi].length > 1 ? 'w' : 'z'))
export const drawn = (w, done) => done[drawKey(w)]?.split(' ')[1]
/** Acht Wörter: zuerst höchstens vier, die noch nicht saßen, dann neue ungefähr in Kursreihenfolge, dann die ältesten gekonnten */
export function drawRound(lv, mode, done) {
  const all = drawWords(lv, mode), old = (r) => shuffled(all.filter((w) => drawn(w, done) === r)).sort((a, b) => done[drawKey(a)].localeCompare(done[drawKey(b)]))
  const weak = old('no'), fresh = shuffled(all.filter((w) => !drawn(w, done)).slice(0, 20))
  const list = [...weak.slice(0, 4), ...fresh, ...weak.slice(4), ...old('ok')].slice(0, 8)
  return shuffled(list).map((w) => ({ t: 'draw', w }))
}
export const drawMarks = (lessons, list, missed, day) => ({ ...lessons, ...Object.fromEntries(list.map((x) => [drawKey(x.w), `${day} ${missed.has(x.w.hanzi) || x.helped ? 'no' : 'ok'}`])) })
