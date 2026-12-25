import { NAMES, RAW_UNITS } from './units.js'
import { QUESTIONS } from './questions.js'
import { RAW_UNITS_2 } from './units2.js'
import { RAW_UNITS_3 } from './units3.js'
import voices from './voices.js'
import { parse } from '../lib/pinyin.js'

export const LEVELS = [1, 2, 3]

const lines = (s = '') =>
  s
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((l) => l.split('|'))
const PUNCT = /[，。！？、：…“”,.!?:]/g
const split = (zh) => zh.replace(/([，。！？、：…”]+)(?=[\u4e00-\u9fff“])/g, '$1 ').split(' ')
/** Wort ohne Satzzeichen */
export const bare = (t) => t.replace(PUNCT, '')

/** Verteilt die Wörter gleichmäßig auf Lektionen mit höchstens sechs Wörtern. */
function chunk(a) {
  const n = Math.ceil(a.length / 6)
  return Array.from({ length: n }, (_, i) => a.slice(Math.round((i * a.length) / n), Math.round(((i + 1) * a.length) / n)))
}

const asked = lines(QUESTIONS)
export const UNITS = [RAW_UNITS, RAW_UNITS_2, RAW_UNITS_3]
  .flatMap((us, k) => us.map((u) => ({ ...u, level: LEVELS[k] })))
  .map((u, i) => {
    const no = i + 1
    const words = lines(u.words).map(([h, p, de]) => ({
      hanzi: h.replace('+', ''),
      syls: parse(p),
      de,
      unit: no,
      lesson: 0,
      hsk: !h.startsWith('+'),
    }))
    const lessons = chunk(words)
    lessons.forEach((l, k) => l.forEach((w) => (w.lesson = k + 1)))
    return {
      no,
      level: u.level,
      title: u.title,
      goal: u.goal,
      grammar: u.grammar,
      lessons,
      sentences: lines(u.sentences).map(([zh, de]) => ({ tokens: split(zh), de, unit: no })),
      dialog: lines(u.dialog).map(([who, zh, de]) => ({ who, tokens: split(zh), de })),
      questions: asked.filter((q) => q[0] === String(no)).map(([, q, ...opts]) => ({ q, opts })),
    }
  })

/** Von Menschen gesprochene Alltagssätze (AISHELL-3); unit = ab hier sind alle Wörter bekannt */
export const VOICES = voices.map((v) => ({ ...v, voice: true }))
export const WORDS = UNITS.flatMap((u) => u.lessons.flat())
/** Stufe eines Kursworts */
export const levelOf = (w) => UNITS[w.unit - 1].level
export const NAME_WORDS = lines(NAMES).map(([h, p, de]) => ({ hanzi: h, syls: parse(p), de, unit: 0, lesson: 0, hsk: false, name: true }))
export const DICT = new Map([...NAME_WORDS, ...WORDS].map((w) => [w.hanzi, w]))
