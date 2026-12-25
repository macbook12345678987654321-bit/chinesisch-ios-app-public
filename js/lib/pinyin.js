// Pinyin wird intern mit Tonziffern gespeichert: "ni3 hao3", 5 = neutral.

const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }

export function parse(numeric) {
  return numeric
    .trim()
    .split(/\s+/)
    .map((s) => {
      const m = /^([a-zü]+)([1-5])$/.exec(s)
      if (!m) throw new Error(`Ungültiges Pinyin: "${s}"`)
      return { base: m[1], tone: Number(m[2]) }
    })
}

/** Setzt das Tonzeichen nach der Regel a/e zuerst, dann ou, sonst letzter Vokal. */
export function mark({ base, tone }) {
  if (tone === 5) return base
  let i = base.search(/[ae]/)
  if (i < 0) i = base.indexOf('ou')
  if (i < 0)
    for (let k = base.length - 1; k >= 0; k--)
      if (MARKS[base[k]]) {
        i = k
        break
      }
  if (i < 0) return base
  return base.slice(0, i) + MARKS[base[i]][tone - 1] + base.slice(i + 1)
}

/** Tatsächlich gesprochene Töne innerhalb eines Wortes (Tonsandhi). */
export function spoken(syls, hanzi = '') {
  // Erhua (这儿) belegt zwei Zeichen, aber nur eine Silbe.
  const chars = [...hanzi].filter((c, i) => !(c === '儿' && i > 0 && [...hanzi].length > syls.length))
  return syls.map((s, i) => {
    const next = syls[i + 1]
    if (!next) return s
    if (chars[i] === '不' && next.tone === 4) return { ...s, tone: 2 }
    if (chars[i] === '一') return { ...s, tone: next.tone === 4 ? 2 : 4 }
    if (s.tone === 3 && next.tone === 3) return { ...s, tone: 2 }
    return s
  })
}

const strip = (s) => {
  let out = ''
  for (const c of s) {
    const v = Object.keys(MARKS).find((k) => MARKS[k].includes(c))
    out += v ?? (/[0-5]/.test(c) ? '' : c)
  }
  return out
}

/** Prüft eine Eingabe als Schriftzeichen, Pinyin mit Ziffern oder mit Tonzeichen. */
export function check(input, hanzi, syls) {
  const inp = input
    .normalize('NFC')
    .toLowerCase()
    .replace(/u:/g, 'ü')
    .replace(/v/g, 'ü')
    .replace(/[\s'’\-.!?，。！？]/g, '')
  if (!inp) return 'wrong'
  if (inp === hanzi) return 'exact'
  const forms = [syls, spoken(syls, hanzi)].flatMap((ss) => [
    ss.map((s) => s.base + s.tone).join(''),
    ss.map((s) => s.base + (s.tone === 5 ? '' : s.tone)).join(''),
    ss.map((s) => s.base + (s.tone === 5 ? 0 : s.tone)).join(''),
    ss.map(mark).join(''),
  ])
  if (forms.includes(inp)) return 'exact'
  return strip(inp) === syls.map((s) => s.base).join('') ? 'tones' : 'wrong'
}
