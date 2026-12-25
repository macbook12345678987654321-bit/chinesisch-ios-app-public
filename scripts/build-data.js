// Lädt die offenen Quelldaten und schreibt kompakte Pakete nach data.
// Aufruf: npm install && npm run data   (nur nötig, wenn sich Wörter ändern; Ergebnis liegt im Repo)
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { promisify } from 'node:util'
import { SIGNS } from '../js/content/blocks.js'
import { DICT, LEVELS, levelOf, WORDS } from '../js/content/course.js'
import { syllableOf } from '../js/lib/blocks.js'
import { writeVersions } from './data-versions.js'
import { COMPONENTS } from './components.js'
import old from '../js/content/generated.js'

const run = promisify(execFile)
const require = createRequire(import.meta.url)
const AUDIO = 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k'
const MMH = 'https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt'
for (const d of ['.cache/hsk', '.cache/syllabs', 'data']) mkdirSync(d, { recursive: true })

async function get(url, file) {
  if (!existsSync(file)) {
    try {
      await run('curl', ['-sf', '--retry', '3', '-o', file, url])
    } catch (e) {
      if (e.code === 22) return null
      throw e
    } // 22 = HTTP-Fehler, z. B. 404
  }
  return readFileSync(file)
}
const word = (w) => get(`${AUDIO}/hsk/${encodeURIComponent(`cmn-${w}.mp3`)}`, `.cache/hsk/${w}.mp3`)
const syl = (s) => get(`${AUDIO}/syllabs/${encodeURIComponent(`cmn-${s.replace('ü', 'v')}.mp3`)}`, `.cache/syllabs/${s}.mp3`)

// Zeichen mit mehreren Lesungen: hier ist nur die Silbenaufnahme eindeutig.
const AMBIGUOUS = new Set(
  '还都只几看好大少上个和会号说要见车那哪给喂里读多听家分玩比别从过教间累离长远正花头打等面次出错干空中为动把差查草发干更角脚节句卡可难胖骑扫刷行页脏种中当'.split(
    '',
  ),
)
const UNSURE = new Set(['着', '啊', '子']) // Aufnahme könnte die betonte Lesung sein
// Silben mit vier deutlichen Aufnahmen (ta, shu, wen, qing fielen in check-audio.js auf)
export const DRILL =
  'ma ba da na la ge ke hao wu yi yu ji qi xi zhu chi shi mei fei bao mao tao gou lou fan man tang fang wan xian ying tong dong guo huo hua xue jiu liu xiao'.split(
    ' ',
  )

// Downloads vorab in Achtergruppen, danach kommt alles aus .cache
const inBatches = async (xs, f) => {
  for (let i = 0; i < xs.length; i += 8) await Promise.all(xs.slice(i, i + 8).map(f))
}
await inBatches(WORDS, (w) => word(w.hanzi))
await inBatches(
  DRILL.flatMap((b) => [1, 2, 3, 4].map((t) => b + t)),
  syl,
)

const words = {}
const synth = []
const voice2 = [] // einsilbige Wörter der zweiten Sprecherin/des zweiten Sprechers
for (const w of WORDS) {
  if (UNSURE.has(w.hanzi)) {
    synth.push(w.hanzi)
    continue
  }
  if (w.hanzi === '得' || w.hanzi === '地') {
    words[w.hanzi] = (await word('的')).toString('base64')
    continue
  } // klingen als Partikel gleich
  const single = w.syls.length === 1 && w.syls[0].tone !== 5
  const buf = single && AMBIGUOUS.has(w.hanzi) ? await syl(w.syls[0].base + w.syls[0].tone) : await word(w.hanzi)
  if (!buf) {
    synth.push(w.hanzi)
    continue
  }
  words[w.hanzi] = buf.toString('base64')
  if (single && !AMBIGUOUS.has(w.hanzi) && w.hanzi !== '来') voice2.push(w.hanzi)
}

const need = new Set(DRILL.flatMap((b) => [1, 2, 3, 4].map((t) => b + t)))
// Zeichen, die allein kein Kurswort sind, spricht die Seite „Wortbausteine“ als Silbe
for (const c of new Set(WORDS.flatMap((w) => [...w.hanzi]))) if (!DICT.has(c) && syllableOf(c)) need.add(syllableOf(c))
const syls = {}
const noSyl = []
for (const s of need) {
  const b = await syl(s)
  if (b) syls[s] = b.toString('base64')
  else noSyl.push(s)
}

const chars = [...new Set(WORDS.flatMap((w) => [...w.hanzi]))]
const strokes = Object.fromEntries(chars.map((c) => [c, require(`hanzi-writer-data/${c}.json`)]))
const mmh = new Map(
  (await get(MMH, '.cache/mmh.txt'))
    .toString()
    .trim()
    .split('\n')
    .map((l) => {
      const e = JSON.parse(l)
      return [e.character, e]
    }),
)
const signs = new Map(SIGNS.trim().split('\n').map((l) => l.split('|')))
const gloss = (c) => COMPONENTS[c] ?? signs.get(c) ?? WORDS.find((w) => w.hanzi === c)?.de
const unknown = new Set()
const parts = {}
for (const c of chars) {
  const e = mmh.get(c)
  if (!e) continue
  const comps = [...e.decomposition].filter((x) => !/[\u2ff0-\u2fff？]/.test(x) && x !== c)
  if (comps.length < 2 || comps.length > 3) continue
  const et = e.etymology ?? {}
  if (et.type === 'pictographic') continue // 日 ist das Bild einer Sonne, nicht 口 + 一
  const out = comps.map((x) => ({
    c: x,
    de: gloss(x),
    role: et.type === 'pictophonetic' ? (x === et.semantic ? 'sinn' : x === et.phonetic ? 'laut' : undefined) : undefined,
    py: x === et.phonetic ? mmh.get(x)?.pinyin?.[0] : undefined,
  }))
  out.forEach((o) => {
    if (!o.de && o.role !== 'laut') unknown.add(o.c)
  })
  if (out.every((o) => o.de || o.role === 'laut')) parts[c] = out
}

const save = (f, d) => {
  const s = JSON.stringify(d)
  writeFileSync(`data/${f}`, s)
  console.log(f, (s.length / 1024).toFixed(0), 'KB')
}
for (const l of LEVELS)
  save(`words${l}.json`, Object.fromEntries(WORDS.filter((w) => levelOf(w) === l && words[w.hanzi]).map((w) => [w.hanzi, words[w.hanzi]])))
save('syllables.json', syls)
save('strokes.json', strokes)
writeFileSync(
  'js/content/generated.js',
  '// Erzeugt von scripts/build-data.js, nicht von Hand ändern.\nexport default ' + JSON.stringify({ drill: DRILL.filter((b) => [1, 2, 3, 4].every((t) => syls[b + t])), voice2, synth, mute: [...new Set([...(old.mute ?? []), ...noSyl])], parts }, null, 1) + '\n',
)
writeVersions()
console.log({
  zeichen: chars.length,
  mitAufbau: Object.keys(parts).length,
  computerstimme: synth,
  silbenFehlen: noSyl,
  ohneDeutsch: [...unknown].join(''),
})
