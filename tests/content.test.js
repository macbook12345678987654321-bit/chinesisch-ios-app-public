import { readFileSync } from 'node:fs'
import { describe, expect, it } from './expect.js'
import generated from '../js/content/generated.js'
import { SIGNS, WHY } from '../js/content/blocks.js'
import { bare, DICT, EXTRA, levelOf, LEVELS, NAME_WORDS, TALKS, UNITS, VOICES, WORDS } from '../js/content/course.js'
import { blockRound, explain, FAMILIES, family, gloss, pieces, sounds, syllableOf } from '../js/lib/blocks.js'
import shapes from '../js/content/shapes.js'
import { hostOf, isRare, isSign, likeness, sign, signRound, SIGNS as SIGNS_ALL, syllable, usesOf } from '../js/lib/signs.js'
import { align, assign, follows, judge, suggest } from '../js/lib/ink.js'
import { clash, drawMarks, drawn, drawRound, drawWords, learnRound, marked, nextSteps, oldRound, oldSteps, ready, signsAt, wordsAt } from '../js/lib/learn.js'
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

describe('Aufnahmen ganzer Sätze', () => {
  const packs = Object.fromEntries(['speech1', 'speech2', 'speech3', 'talks', 'voices'].map((n) => [n, json(n)]))
  const lines = [...UNITS.flatMap((u) => [...u.sentences, ...u.dialog]), ...TALKS.flatMap((t) => t.dialog)]
  it('jeder Satz und jede Dialogzeile hat genau eine eigene Aufnahme', () => {
    const missing = [...lines, ...VOICES].filter((l) => !packs[l.pack][l.key]).map((l) => l.key)
    expect(missing).toEqual([])
  })
  it('Wörter ohne menschliche Aufnahme, Namen und Zusatzwörter sind ebenfalls vertont', () => {
    const missing = [
      ...WORDS.filter((w) => generated.synth.includes(w.hanzi) && !packs[`speech${levelOf(w)}`][w.hanzi]),
      ...NAME_WORDS.filter((w) => !packs.speech1[w.hanzi]),
      ...EXTRA.filter((w) => !packs.talks[w.hanzi]),
    ].map((w) => w.hanzi)
    expect(missing).toEqual([])
  })
  it('besteht aus lückenlosen 24-ms-Rahmen, damit Dialoge am Stück laufen, und hat eine glaubhafte Länge', () => {
    for (const l of lines) {
      const b = Buffer.from(packs[l.pack][l.key], 'base64')
      expect(b.length % 96, l.key).toBe(0)
      for (let i = 0; i < b.length; i += 96) if (b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) throw new Error(`Rahmen ${i / 96} in ${l.key}`)
      const perSyllable = b.length / 4000 / l.tokens.join('').replace(/[^\u4e00-\u9fff]/g, '').length
      expect(perSyllable > 0.12 && perSyllable < 0.9, `${l.key}: ${perSyllable.toFixed(2)} s je Silbe`).toBe(true)
    }
  })
  it('die App benutzt nirgends die unzuverlässige Sprachausgabe des Geräts', () => {
    expect(readFileSync(new URL('../js/lib/audio.js', import.meta.url), 'utf8')).not.toContain('speechSynthesis')
  })
})

describe('Gespräche', () => {
  it('haben Länge, Fragen und nur bekannte oder angekündigte Wörter', () => {
    expect(TALKS.length).toBeGreaterThan(20)
    for (const t of TALKS) {
      expect(t.dialog.length, t.title).toBeGreaterThan(8)
      expect(t.questions, t.title).toHaveLength(2)
      for (const q of t.questions) expect(new Set(q.opts).size, q.q).toBe(3)
      for (const l of t.dialog) {
        expect(l.de, l.key).toBeTruthy()
        for (const w of l.tokens.map(bare).filter(Boolean)) {
          expect(DICT.has(w), `${w} in ${l.key}`).toBe(true)
          const d = DICT.get(w)
          if (!d.talk && !d.name && levelOf(d) > 2) expect(t.fresh.includes(d), w).toBe(true)
        }
      }
      const who = [...new Set(t.dialog.map((l) => l.who))]
      expect(who.flatMap((w) => role(t, w))).toHaveLength(t.dialog.length)
    }
    for (const w of EXTRA) expect(WORDS.some((x) => x.hanzi === w.hanzi), w.hanzi).toBe(false)
  })
})

describe('Wortbausteine', () => {
  const long = WORDS.filter((w) => [...w.hanzi].length > 1)
  it('erklären jedes mehrsilbige Wort der Stufen 1 bis 3 lückenlos', () => {
    for (const w of long) {
      const p = pieces(w)
      expect(explain(w.hanzi), w.hanzi).toBeTruthy()
      expect(p.length, w.hanzi).toBeGreaterThan(1)
      expect(p.map((x) => x.zh).join('')).toBe(w.hanzi)
      expect(p.flatMap((x) => x.syls).length, w.hanzi).toBe(w.syls.length)
      for (const x of p) expect(x.de, `${x.zh} in ${w.hanzi}`).toBeTruthy()
    }
    for (const l of WHY.trim().split('\n')) expect(DICT.has(l.split('|')[0]), l).toBe(true)
    const signs = SIGNS.trim().split('\n').map((l) => l.split('|')[0])
    expect(new Set(signs).size).toBe(signs.length)
  })
  it('kennen zu jedem Zeichen Bedeutung, Aussprache und Ton', () => {
    const syl = json('syllables')
    const silent = []
    for (const c of new Set(WORDS.flatMap((w) => [...w.hanzi]))) {
      expect(gloss(c), c).toBeTruthy()
      expect(sounds(c).length, c).toBeGreaterThan(0)
      if (!DICT.has(c) && !syl[syllableOf(c)]) silent.push(c)
    }
    expect(silent).toEqual(['据'])
  })
  it('stellen Familien und eindeutige Fragen zusammen', () => {
    expect(family('电').map((w) => w.hanzi)).toContain('电脑')
    expect(FAMILIES[0].words.length).toBeGreaterThan(9)
    for (const l of LEVELS)
      for (let i = 0; i < 20; i++) {
        const r = blockRound(l, levelOf)
        expect(r).toHaveLength(10)
        for (const e of r) {
          expect(new Set(e.opts).size).toBe(4)
          expect(e.opts).toContain(e.w.de)
        }
      }
  })
})

describe('Radikale und Klangteile', () => {
  const chars = [...new Set(WORDS.flatMap((w) => [...w.hanzi]))]
  it('zerlegen jedes Kurszeichen in bekannte Teile, ohne im Kreis zu laufen', () => {
    for (const c of chars) expect(isSign(c) && sign(c).course, c).toBe(true)
    const walk = (c, path) => {
      expect(path.includes(c), `Kreis: ${path.join('')}${c}`).toBe(false)
      expect(isSign(c), c).toBe(true)
      expect(sign(c).de, c).toBeTruthy()
      for (const p of sign(c).parts) expect('skbf'.includes(p.role), c).toBe(true), walk(p.c, [...path, c])
    }
    for (const c of SIGNS_ALL.keys()) walk(c, [])
    expect([...SIGNS_ALL.values()].filter((x) => x.course && !x.text).map((x) => x.c)).toEqual([])
  })
  it('Klangteile haben eine Aussprache; Texte nutzen keine Zeichen, die Schriften fehlen', () => {
    for (const x of SIGNS_ALL.values()) {
      for (const p of x.parts) if ('kb'.includes(p.role)) expect(sign(p.c).syl, `${p.c} in ${x.c}`).toBeTruthy()
      for (const p of x.parts) if (isRare(p.c)) expect(hostOf(p.c), `${p.c} in ${x.c}`).toBeTruthy()
      expect([...x.text].filter(isRare).join(''), x.c).toBe('')
      if (!x.course) expect(usesOf(x.c).length > 0 || [...SIGNS_ALL.values()].some((y) => y.parts.some((p) => p.c === x.c)), `unbenutzt: ${x.c}`).toBe(true)
    }
  })
  it('jeder Strich gehört zu genau einem Teil', () => {
    const strokes = json('strokes')
    for (const c of chars) {
      const n = sign(c).parts.length
      expect(!!shapes[c], c).toBe(n > 0)
      if (!n) continue
      expect(shapes[c].length, c).toBe(strokes[c].strokes.length)
      expect(new Set(shapes[c]).size, c).toBe(n)
      expect(Math.max(...shapes[c]), c).toBe(n - 1)
    }
  })
  it('vergleichen den Klang richtig', () => {
    const s = (x) => syllable(x)
    expect(syllable('lǜ')).toEqual({ base: 'lü', tone: 4 })
    expect(likeness(s('qīng'), s('qīng'))).toBe('klingt gleich')
    expect(likeness(s('mǎ'), s('mā'))).toBe('gleiche Silbe, anderer Ton')
    expect(likeness(s('kě'), s('hé'))).toBe('reimt sich')
    expect(likeness(s('dīng'), s('dǎ'))).toBe('gleicher Anlaut')
  })
  it('stellen eindeutige Übungsrunden zusammen', () => {
    for (const l of LEVELS)
      for (let i = 0; i < 40; i++) {
        const r = signRound(l)
        expect(r).toHaveLength(10)
        for (const e of r) {
          const right = e.t === 'part' ? e.opts.filter((o) => o.de === e.w.de) : e.t === 'role' ? e.opts.filter((o) => o.role === e.ask) : e.opts.filter((o) => o === e.right)
          expect(right, e.w.c).toHaveLength(1)
          if (e.t === 'theme') for (const o of e.opts) expect(o.parts.some((p) => p.c === e.w.c), `${e.w.c} in ${o.c}`).toBe(o === e.right)
        }
      }
  })
})

describe('Aus dem Kopf schreiben', () => {
  const data = json('strokes')
  // Saubere Zeichnung: verkleinert, verschoben, leicht verzerrt
  const ink = (c) => data[c].medians.map((m, i) => m.map(([x, y]) => [x * 0.55 + 130 + (i % 3) * 6, (900 - y) * 0.6 + 90 - (i % 2) * 7]))
  const chars = Object.keys(data)
  it('erkennt jedes Kurszeichen und schlägt es vor', () => {
    for (const c of chars) {
      const r = judge(ink(c), c, data)
      expect(r.ok && r.order && !r.turned && !r.missing.length, c).toBe(true)
    }
    for (const c of chars.filter((_, i) => i % 5 === 0)) expect(suggest(ink(c), data).map((x) => x.c).includes(c), c).toBe(true)
  })
  it('bemerkt fehlende und überzählige Striche', () => {
    for (const c of chars.filter((x, i) => i % 4 === 0 && data[x].medians.length > 1)) {
      const less = judge(ink(c).slice(0, -1), c, data)
      expect(less.ok, c).toBe(false)
      expect(less.missing, c).toHaveLength(1)
      const more = judge([...ink(c), [[100, 100], [600, 600]]], c, data)
      expect(more.ok, c).toBe(false)
      expect(more.extra, c).toBe(1)
    }
  })
  it('lässt andere Reihenfolge und Richtung gelten, sagt es aber', () => {
    const a = ink('好')
    const r = judge([a[3], a[4], a[5], a[0], a[1], a[2]], '好', data)
    expect(r.ok).toBe(true)
    expect(r.order).toBe(false)
    const b = ink('十')
    b[0].reverse()
    expect(judge(b, '十', data).ok).toBe(true)
    expect(judge(b, '十', data).turned).toBe(1)
  })
  it('prüft beim Nachfahren Ort und Richtung jedes Strichs', () => {
    for (const c of chars) data[c].medians.forEach((m, i) => {
      const s = m.map(([x, y]) => [x + 35, 900 - y - 30])
      expect(follows(s, data[c], i), `${c} ${i}`).toBe('ok')
      expect(follows(s.map(([x, y]) => [x + 300, y]), data[c], i), `${c} ${i}`).toBe('off')
    })
    expect(follows([[850, 450], [150, 480]], data['一'], 0)).toBe('turned')
  })
  it('unterscheidet ähnliche Zeichen', () => {
    for (const [x, c] of [['人', '八'], ['未', '末'], ['天', '夫'], ['己', '已'], ['牛', '午'], ['大', '太']])
      if (data[x] && data[c]) expect(judge(ink(x), c, data).ok, `${x} als ${c}`).toBe(false)
  })
  it('verkraftet Kleckse und leere Zeichnungen', () => {
    for (const x of [[[[5, 5]]], [[[5, 5], [5, 5]]], [[[1, 1], [900, 900]], [[3, 3]]]]) for (const c of ['一', '好', '国']) expect(typeof judge(x, c, data).ok).toBe('boolean')
    expect(suggest([], data)).toEqual([])
    expect(align([], data['好'])).toEqual([])
    expect(assign([[1, 0, 9], [0, 5, 9], [9, 9, 1]])).toEqual([1, 0, 2])
  })
  it('wiederholt, was noch nicht sitzt', () => {
    for (const l of LEVELS) for (const mode of ['z', 'w', 'zw']) {
      const all = drawWords(l, mode)
      for (const w of all) for (const c of w.hanzi) expect(!!data[c], c).toBe(true)
      const a = drawRound(l, mode, {})
      expect(new Set(a.map((x) => x.w)).size).toBe(8)
      a[1].helped = true
      const done = drawMarks({}, a, new Set([a[0].w.hanzi]), '2026-12-26')
      expect(a.filter((x) => drawn(x.w, done) === 'no').length).toBe(2)
      const b = drawRound(l, mode, done).map((x) => x.w)
      expect(b.includes(a[0].w) && b.includes(a[1].w) && !b.includes(a[2].w)).toBe(true)
      expect(drawRound(l, mode, drawMarks({}, all.map((w) => ({ w })), new Set(), '2026-12-26'))).toHaveLength(8)
    }
  })
})

describe('Aufbau lernen', () => {
  const solvable = (e) => {
    if (e.t === 'sign' || e.t === 'intro') return
    if (e.t === 'join') {
      const rest = [...e.tiles]
      for (const c of e.w.hanzi) { const i = rest.indexOf(c); expect(i >= 0, `${c} fehlt für ${e.w.hanzi}`).toBe(true); rest.splice(i, 1) }
      return expect(rest.length >= 2, e.w.hanzi).toBe(true)
    }
    expect(e.opts.length, `${e.t} ${e.w.hanzi}`).toBe(4)
    const text = (o) => o.de ?? o
    expect(e.opts.filter((o) => text(o) === e.w.de), `${e.t} ${e.w.hanzi}`).toHaveLength(1)
    if (e.t === 'gist') for (const o of e.opts) if (o.c !== e.w.c) expect(clash(o.de, e.w.de), `${o.c} und ${e.w.c}`).toBe(false)
  }
  for (const mode of ['z', 'w', 'zw'])
    it(`führt mit „${mode}“ in jeder Stufe bis zum Ende`, () => {
      for (const l of LEVELS) {
        let done = {}, rounds = 0
        for (let steps; (steps = nextSteps(l, mode, done)).length; ) {
          expect(++rounds < 400).toBe(true)
          learnRound(steps, l).forEach(solvable)
          for (const x of steps) {
            if (x.w && mode === 'zw') for (const c of x.w.hanzi) expect(!!done[`z:${c}`], `${c} vor ${x.w.hanzi}`).toBe(true)
            done = marked(done, [x], '2026-12-26')
          }
        }
        if (mode !== 'w') for (const x of signsAt(l)) expect(!!done[`z:${x.c}`], x.c).toBe(true)
        if (mode !== 'z') for (const x of wordsAt(l)) expect(!!done[`w:${x.w.hanzi}`], x.w.hanzi).toBe(true)
        const old = oldSteps(l, mode, done)
        expect(old).toHaveLength(10)
        oldRound(old, l).forEach(solvable)
      }
    })
  it('bietet nach 你 und 好 das Wort 你好 an', () => {
    expect(ready(1, {})).toHaveLength(0)
    expect(ready(1, { 'z:你': 'x', 'z:好': 'x' }).map((x) => x.w.hanzi)).toEqual(['你好'])
    expect(nextSteps(1, 'zw', {}).slice(0, 3).map((x) => x.c ?? x.w.hanzi)).toEqual(['你', '好', '你好'])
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
