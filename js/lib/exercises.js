import { bare, DICT, UNITS, VOICES, WORDS } from '../content/course.js'
import gen from '../content/generated.js'
import { packOf } from './audio.js'
import { mark, spoken } from './pinyin.js'

export function shuffle(a) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}
export const pick = (a) => a[Math.floor(Math.random() * a.length)]

const synth = new Set(gen.synth)
export const hasRecording = (w) => !synth.has(w.hanzi) && !w.name
export const pinyin = (w) => w.syls.map(mark).join('')
const sound = (w) => w.syls.map((s) => s.base + s.tone).join('')
export const pattern = (w) => spoken(w.syls, w.hanzi).map((s) => s.tone)

/** Falsche Antworten: nie gleich klingend, nie gleiche Bedeutung; bevorzugt aus Bekanntem. */
export function distractors(w, n = 3) {
  const at = (x) => x.unit * 10 + x.lesson
  const out = []
  const pool = [...shuffle(WORDS.filter((x) => at(x) <= at(w))), ...WORDS.filter((x) => at(x) > at(w))]
  for (const x of pool) {
    if (out.length === n) break
    if ([w, ...out].every((o) => sound(o) !== sound(x) && o.de !== x.de && !overlap(o.de, x.de))) out.push(x)
  }
  return out
}
// "sich ausruhen, Pause" und "Pause machen" wären beide vertretbar
const overlap = (a, b) => {
  const set = (s) =>
    new Set(
      s
        .replace(/\(.*?\)/g, '')
        .split(/[,;]/)
        .map((x) => x.trim().toLowerCase())
        .filter(Boolean),
    )
  const B = set(b)
  return [...set(a)].some((x) => B.has(x))
}

export function tonePatterns(right, n = 4) {
  if (right.length === 1) return [1, 2, 3, 4].map((t) => [t])
  const seen = new Map([[right.join(), right]])
  for (let i = 0; seen.size < n && i < 200; i++) {
    const k = Math.floor(Math.random() * right.length)
    const p = right.map((t, j) => (j === k || Math.random() < 0.3 ? pick(j && right[j] === 5 ? [1, 2, 3, 4, 5, 5] : [1, 2, 3, 4]) : t))
    if (!p.some((t, j) => t === 3 && p[j + 1] === 3)) seen.set(p.join(), p) // 3-3 wird nie so gesprochen
  }
  return shuffle([...seen.values()])
}

/** Hörbar eindeutig: echte Aufnahme, höchstens zwei Silben, Ton laut Wörterbuch = gesprochener Ton. */
export const toneReady = (w) =>
  hasRecording(w) && w.syls.length <= 2 && w.syls[0].tone !== 5 && pattern(w).every((t, i) => t === w.syls[i].tone)

export function known(unit, lesson) {
  return new Set([...DICT.values()].filter((w) => w.unit < unit || (w.unit === unit && w.lesson <= lesson)).map((w) => w.hanzi))
}

const words = (s) => s.tokens.map(bare).filter(Boolean)

function build(s, pool) {
  const own = words(s)
  const extra = shuffle(pool.filter((x) => !own.includes(x))).slice(0, own.length < 7 ? 2 : 1)
  return { t: 'build', s, tiles: shuffle([...own, ...extra]) }
}
function sense(s, blind = false) {
  const near = s.voice
    ? VOICES.filter((v) => Math.abs(v.unit - s.unit) <= 8)
    : UNITS.filter((u) => Math.abs(u.no - s.unit) <= 2).flatMap((u) => u.sentences)
  const others = shuffle(near.filter((x) => x.de !== s.de && x.tokens.join() !== s.tokens.join()))
  return { t: 'sense', s, blind, opts: shuffle([s.de, ...new Set(others.map((o) => o.de))].slice(0, 3)) }
}
const mean = (w) => ({ t: 'mean', w, opts: shuffle([w, ...distractors(w)]) })
const hear = (w) => ({ t: 'hear', w, opts: shuffle([w, ...distractors(w)]) })
const tone = (w) => ({ t: 'tone', w, opts: tonePatterns(pattern(w)) })

/** Wortlektion: vorstellen, sofort abrufen, dann gemischt, zuletzt im Satz. */
export function lesson(u, no) {
  const ws = u.lessons[no - 1],
    out = []
  for (let i = 0; i < ws.length; i += 2) {
    const pair = ws.slice(i, i + 2)
    out.push(...pair.map((w) => ({ t: 'intro', w })), ...shuffle(pair).map(mean))
  }
  out.push(...shuffle(ws.flatMap((w) => [hear(w), toneReady(w) ? tone(w) : { t: 'type', w }])))
  const k = known(u.no, no),
    fresh = new Set(ws.map((w) => w.hanzi))
  const fit = u.sentences.filter((s) => words(s).length > 2 && words(s).every((t) => k.has(t)))
  const best = [...fit].sort((a, b) => Number(words(b).some((t) => fresh.has(t))) - Number(words(a).some((t) => fresh.has(t))))
  return [...out, ...best.slice(0, 2).map((s) => build(s, [...fresh]))]
}

/** Satzlektion am Ende jeder Einheit */
export function sentences(u) {
  const pool = u.lessons.flat().map((w) => w.hanzi)
  return shuffle(u.sentences).map((s, i) => (i % 2 && words(s).length > 2 ? build(s, pool) : sense(s, i % 4 === 0)))
}

// ---- Hören, Sprechen, Stufentest ----
/** Echte Aufnahmen mit bekannten Wörtern, bevorzugt aus den zehn jüngsten Einheiten; ganz am Anfang mit Kurssätzen aufgefüllt */
function real(unit, n) {
  const ok = VOICES.filter((s) => s.unit <= unit)
  return [
    ...shuffle(ok.filter((s) => s.unit > unit - 10)),
    ...shuffle(ok.filter((s) => s.unit <= unit - 10)),
    ...shuffle(
      UNITS.filter((u) => u.no <= unit)
        .flatMap((u) => u.sentences)
        .filter((s) => words(s).length > 2),
    ),
  ].slice(0, n)
}

export const listenRound = (unit) => real(unit, 10).map((s) => sense(s, true))
export const speakRound = (unit) => real(unit, 6).map((s) => ({ t: 'say', s }))
export const ask = (u, q) => ({ t: 'dialog', lines: u.dialog, q, opts: shuffle(q.opts) })
export const dialogRound = (u) => u.questions.map((q) => ask(u, q))
/** Eine Rolle sprechen; die Sätze der anderen davor spielt die App. */
export function role(u, who) {
  const out = []
  let before = []
  for (const l of u.dialog) {
    if (l.who !== who) {
      before.push(l)
      continue
    }
    out.push({ t: 'say', s: l, before })
    before = []
  }
  return out
}

export const SKILLS = ['Wörter', 'Hören', 'Satzbau', 'Sprechen']
export const skillOf = (e) =>
  e.t === 'build'
    ? 'Satzbau'
    : e.t === 'say'
      ? 'Sprechen'
      : e.t === 'dialog' || (e.t === 'sense' && e.blind) || e.t === 'hear'
        ? 'Hören'
        : 'Wörter'
/** Stufentest: 8 Wörter, 5 gehörte Sätze, 3 Dialoge, 5 Sätze bauen, 3 Sätze sprechen */
export function levelTest(level) {
  const us = UNITS.filter((u) => u.level === level),
    ws = us.flatMap((u) => u.lessons.flat())
  const ss = shuffle(us.flatMap((u) => u.sentences).filter((s) => words(s).length > 2 && words(s).length <= 9))
  const vs = shuffle(VOICES.filter((s) => UNITS[s.unit - 1].level === level))
  return [
    ...shuffle(ws).slice(0, 8).map(mean),
    ...vs.slice(0, 5).map((s) => sense(s, true)),
    ...shuffle(us)
      .slice(0, 3)
      .map((u) => ask(u, pick(u.questions))),
    ...ss.slice(0, 5).map((s) =>
      build(
        s,
        UNITS[s.unit - 1].lessons.flat().map((w) => w.hanzi),
      ),
    ),
    ...vs.slice(5, 8).map((s) => ({ t: 'say', s })),
  ]
}

const TIME = new Set('今天 明天 昨天 现在 早上 上午 中午 下午 晚上 白天 今年 明年 去年 星期天 星期日'.split(' '))
/** Prüft die Satzstellung. Zeitangabe und Subjekt dürfen am Satzanfang tauschen. */
export function buildOk(s, answer) {
  const own = words(s),
    eq = (a) => a.join('') === answer.join('')
  if (eq(own)) return true
  const [a, b, ...rest] = own
  return TIME.has(a) !== TIME.has(b) && eq([b, a, ...rest])
}

// ---- Tontrainer ----

/** Trefferquote je Ton, mit Startwert, damit wenige Antworten nicht zu stark wiegen */
export function accuracy(conf, t) {
  let n = 0,
    ok = 0
  for (const [k, v] of Object.entries(conf))
    if (k[0] === String(t)) {
      n += v
      if (k[2] === k[0]) ok += v
    }
  return { n, rate: n ? ok / n : 0 }
}
function weakTone(conf) {
  const w = [1, 2, 3, 4].map((t) => {
    const a = accuracy(conf, t)
    return [t, 0.25 + 1 - (a.rate * a.n + 1) / (a.n + 2)]
  })
  let r = Math.random() * w.reduce((s, x) => s + x[1], 0)
  for (const [t, x] of w) if ((r -= x) <= 0) return t
  return 4
}
export function toneQuestion(mode, conf) {
  const target = weakTone(conf)
  if (mode === 'single') {
    const opts = tonePatterns([target])
    // Zwei verschiedene Stimmen im Wechsel
    const w2 = gen.voice2.map((h) => DICT.get(h)).filter((w) => w.syls[0].tone === target)
    if (Math.random() < 0.5 && w2.length) {
      const w = pick(w2)
      return { key: w.hanzi, pack: packOf(w), tones: [target], opts, label: `${w.hanzi} ${pinyin(w)}`, de: w.de }
    }
    const base = pick(gen.drill)
    return { key: base + target, pack: 'syllables', tones: [target], opts, label: mark({ base, tone: target }) }
  }
  const pairs = WORDS.filter((w) => w.syls.length === 2 && toneReady(w))
  const w = pick(pairs.filter((x) => pattern(x).includes(target)))
  return { key: w.hanzi, pack: packOf(w), tones: pattern(w), opts: tonePatterns(pattern(w)), label: `${w.hanzi} ${pinyin(w)}`, de: w.de }
}

/** Für die Wiederholung in derselben Lektion: neue Reihenfolge, damit man sich nicht die Position merkt. */
export function again(ex) {
  if (ex.t === 'mean' || ex.t === 'hear') return { ...ex, opts: shuffle(ex.opts) }
  if (ex.t === 'sense') return { ...ex, opts: shuffle(ex.opts) }
  if (['gist', 'make', 'block'].includes(ex.t)) return { ...ex, opts: shuffle(ex.opts) }
  if (ex.t === 'build' || ex.t === 'join') return { ...ex, tiles: shuffle(ex.tiles) }
  return ex
}

const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
/** Sucht nach Zeichen, Pinyin (mit oder ohne Töne) und Deutsch. Beste Treffer zuerst. */
export function search(q, list) {
  const raw = q.trim(),
    py = plain(raw).replace(/[1-5\s]/g, ''),
    de = plain(raw)
  if (!raw) return list
  const rank = (w) => {
    const p = plain(pinyin(w)),
      d = plain(w.de)
    if (w.hanzi === raw || p === py || d.split(/[,;(]/).some((x) => x.trim() === de)) return 0
    if (w.hanzi.includes(raw) || (py && p.startsWith(py))) return 1
    if (d.split(/[^\p{L}]+/u).some((x) => x.startsWith(de))) return 2
    return de.length > 2 && d.includes(de) ? 3 : 9
  }
  return list
    .map((w) => [rank(w), w])
    .filter(([r]) => r < 9)
    .sort((a, b) => a[0] - b[0])
    .map(([, w]) => w)
}
