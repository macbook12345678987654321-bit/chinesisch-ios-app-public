import { readFileSync } from 'node:fs'
import { describe, expect, it } from './expect.js'
import generated from '../js/content/generated.js'
import { bare, DICT, levelOf, LEVELS, NAME_WORDS, UNITS, VOICES, WORDS } from '../js/content/course.js'
import { buildOk, lesson, levelTest, listenRound, role, search, sentences, speakRound } from '../js/lib/exercises.js'
import { contour } from '../js/lib/pitch.js'

const json = (f) => JSON.parse(readFileSync(new URL(`../data/${f}.json`, import.meta.url), 'utf8'))

describe('Kursinhalt', () => {
  it('enthält genau die HSK-Listen 1 bis 3, jedes Wort einmal', () => {
    for (const level of LEVELS) {
      const official = readFileSync(new URL(`../scripts/hsk${level}-2026.txt`, import.meta.url), 'utf8')
        .trim()
        .split('\n')
        .sort()
      expect(
        WORDS.filter((w) => w.hsk && levelOf(w) === level)
          .map((w) => w.hanzi)
          .sort(),
      ).toEqual(official)
    }
    expect(new Set(WORDS.map((w) => w.hanzi)).size).toBe(WORDS.length)
  })
  it('hat so viele Silben wie Zeichen (Erhua ausgenommen)', () => {
    for (const w of [...WORDS, ...NAME_WORDS]) {
      const erhua = w.syls.at(-1).base.endsWith('r') && w.hanzi.endsWith('儿') && w.syls.at(-1).base !== 'er'
      expect(w.syls.length, w.hanzi).toBe([...w.hanzi].length - (erhua ? 1 : 0))
    }
  })
  it('benutzt in Sätzen und Dialogen nur schon eingeführte Wörter', () => {
    const bad = []
    for (const u of UNITS)
      for (const s of [...u.sentences, ...u.dialog]) {
        expect(s.de, s.tokens.join('')).toBeTruthy()
        for (const t of s.tokens.map(bare))
          if (t && !(DICT.has(t) && DICT.get(t).unit <= u.no)) bad.push(`E${u.no}: ${t} (${s.tokens.join('')})`)
      }
    expect(bad).toEqual([])
  })
  it('hat Strichdaten für jedes Zeichen und Aufnahme oder Ersatz für jedes Wort', () => {
    const strokes = json('strokes'),
      words = { ...json('words1'), ...json('words2'), ...json('words3') },
      gen = generated
    for (const w of WORDS) {
      for (const c of w.hanzi) expect(strokes[c], c).toBeTruthy()
      expect(Boolean(words[w.hanzi]) !== gen.synth.includes(w.hanzi), w.hanzi).toBe(true)
    }
  })
})

describe('Hören und Sprechen', () => {
  it('hat zu jedem Alltagssatz eine echte Aufnahme und nur eingeführte Wörter', () => {
    const packed = json('voices')
    const zh = VOICES.map((v) => v.tokens.join(''))
    expect(new Set(zh).size).toBe(zh.length)
    expect(Object.keys(packed).sort()).toEqual([...zh].sort())
    for (const v of VOICES) {
      expect(Math.max(...v.tokens.map((t) => DICT.get(bare(t)).unit)), v.tokens.join('')).toBe(v.unit)
      expect(v.de.length).toBeGreaterThan(3)
      expect(packed[v.tokens.join('')].length).toBeGreaterThan(2000)
    }
  })
  it('stellt zu jedem Dialog zwei eindeutige Fragen', () => {
    for (const u of UNITS) {
      expect(u.dialog.length, u.title).toBeGreaterThan(2)
      expect(u.questions, u.title).toHaveLength(2)
      for (const q of u.questions) expect(new Set(q.opts).size, q.q).toBe(3)
    }
  })
  it('stellt vollständige Runden, Rollen und Stufentests zusammen', () => {
    for (const l of LEVELS)
      for (let i = 0; i < 30; i++) {
        const t = levelTest(l)
        expect(t).toHaveLength(24)
        for (const e of t) if ('s' in e) expect(UNITS[e.s.unit - 1].level).toBe(l)
      }
    for (const u of UNITS) {
      if (u.no >= 3) {
        expect(listenRound(u.no)).toHaveLength(10)
        expect(speakRound(u.no)).toHaveLength(6)
      }
      const who = [...new Set(u.dialog.map((x) => x.who))]
      expect(who.flatMap((w) => role(u, w))).toHaveLength(u.dialog.length)
    }
  })
})

describe('Suche', () => {
  const first = (q) => search(q, WORDS)[0]?.hanzi
  it('findet das Naheliegende zuerst', () => {
    expect([first('kaufen'), first('lü4 se4'), first('mǎi'), first('医院'), first('Hund')]).toEqual(['买', '绿色', '买', '医院', '狗'])
    expect(search('lü', WORDS).map((w) => w.hanzi)).not.toContain('了')
    expect(search('xyz', WORDS)).toEqual([])
  })
})

describe('Übungen', () => {
  it('jede Lektion ist lösbar und eindeutig', () => {
    for (const u of UNITS)
      for (const ex of [...u.lessons.flatMap((_, i) => lesson(u, i + 1)), ...sentences(u)]) {
        if (ex.t === 'mean' || ex.t === 'hear') {
          expect(ex.opts).toHaveLength(4)
          expect(ex.opts.filter((o) => o.hanzi === ex.w.hanzi)).toHaveLength(1)
          expect(new Set(ex.opts.map((o) => o.de)).size).toBe(4)
        }
        if (ex.t === 'tone') {
          expect(ex.opts).toHaveLength(4)
          expect(ex.opts.map(String)).toContain(String(ex.w.syls.map((s) => s.tone)))
        }
        if (ex.t === 'sense') {
          expect(new Set(ex.opts).size).toBe(3)
          expect(ex.opts).toContain(ex.s.de)
        }
        if (ex.t === 'build') {
          const own = ex.s.tokens.map(bare).filter(Boolean)
          expect(buildOk(ex.s, own)).toBe(true)
          const tiles = [...ex.tiles]
          for (const t of own) {
            const i = tiles.indexOf(t)
            expect(i, t).toBeGreaterThanOrEqual(0)
            tiles.splice(i, 1)
          }
        }
      }
  })
  it('erlaubt Zeitangabe vor oder nach dem Subjekt, sonst keine Umstellung', () => {
    const s = { tokens: ['星期天', '我', '休息。'], de: '', unit: 13 }
    expect(buildOk(s, ['我', '星期天', '休息'])).toBe(true)
    expect(buildOk(s, ['我', '休息', '星期天'])).toBe(false)
  })
})

describe('Tonhöhe', () => {
  const tone = (f, rate = 44100, sec = 0.5) => {
    let ph = 0
    return Float32Array.from({ length: rate * sec }, (_, i) => {
      ph += (2 * Math.PI * f(i / rate / sec)) / rate
      return 0.3 * Math.sin(ph) + 0.15 * Math.sin(2 * ph)
    })
  }
  it('misst Höhe und Umfang', () => {
    const flat = contour(
      tone(() => 200),
      44100,
    )
    expect(flat.medianHz).toBeCloseTo(200, -0.5)
    expect(flat.range).toBeLessThan(0.5)
    const fall = contour(
      tone((t) => 300 * 2 ** -t),
      44100,
    )
    expect(fall.range).toBeGreaterThan(8.5)
    expect(fall.semis[0]).toBeGreaterThan(fall.semis.at(-1))
  })
  it('erkennt Stille', () => expect(contour(new Float32Array(44100), 44100)).toBeNull())
})
