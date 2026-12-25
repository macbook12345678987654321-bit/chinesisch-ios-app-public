// Holt echte Satzaufnahmen aus AISHELL-3 (Apache 2.0) und packt sie nach data/voices.json.
// Aufruf: node scripts/build-voices.js   (braucht curl, tar und ffmpeg; Auswahl und Übersetzung in voices.txt)
// Beim ersten Mal wird das 19-GB-Archiv einmal durchgelesen, gespeichert werden nur die gebrauchten Aufnahmen.
import { execFile, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { promisify } from 'node:util'
import { bare, DICT } from '../js/content/course.js'
import { spoken } from '../js/lib/pinyin.js'
import { writeVersions } from './data-versions.js'

const run = promisify(execFile)
const SRC = 'https://huggingface.co/datasets/AISHELL/AISHELL-3/resolve/main',
  DIR = '.cache/aishell3'
const ARCHIVE = 'https://huggingface.co/datasets/SMIIP-lab/AISHELL-3/resolve/main/data_aishell3.tgz'
mkdirSync(DIR, { recursive: true })
async function get(path, file) {
  if (existsSync(file)) return
  await run('curl', ['-sfL', '--retry', '3', '-m', '90', '-o', `${file}.part`, `${SRC}/${path}`])
  renameSync(`${file}.part`, file)
}
const wavOf = (t) => `${DIR}/${t.file}`
await Promise.all([
  get('train/content.txt', `${DIR}/train.txt`),
  get('test/content.txt', `${DIR}/test.txt`),
  get('spk-info.txt', `${DIR}/spk.txt`),
])

/** Zerlegt in möglichst wenige Kurswörter. */
function split(zh) {
  const best = [[], ...Array(zh.length).fill(null)]
  for (let i = 0; i < zh.length; i++)
    for (let n = 1; best[i] && n <= 5 && i + n <= zh.length; n++) {
      const w = zh.slice(i, i + n)
      if (DICT.has(w) && (!best[i + n] || best[i + n].length > best[i].length + 1)) best[i + n] = [...best[i], w]
    }
  return best[zh.length]
}
const speaker = new Map(
  readFileSync(`${DIR}/spk.txt`, 'utf8')
    .split('\n')
    .map((l) => l.trim().split('\t'))
    .filter((x) => x.length === 4)
    .map(([id, age, sex, accent]) => [id, { age, sex, accent }]),
)

const takes = new Map()
for (const set of ['train', 'test'])
  for (const l of readFileSync(`${DIR}/${set}.txt`, 'utf8').trim().split('\n')) {
    const [file, t] = l.trim().split('\t'),
      p = t.split(' '),
      zh = p.filter((_, i) => i % 2 === 0).join('')
    takes.set(zh, [...(takes.get(zh) ?? []), { set, file, py: p.filter((_, i) => i % 2) }])
  }

const rows = readFileSync('scripts/voices.txt', 'utf8')
    .trim()
    .split('\n')
    .map((l) => l.split('|')),
  skip = []
const all = rows.flatMap(([zh]) => takes.get(zh.replace(/[^\u4e00-\u9fff]/g, '')) ?? [])
const missing = all.filter((t) => !existsSync(wavOf(t)))
if (missing.length) {
  writeFileSync(`${DIR}/muster.txt`, missing.map((t) => `*/${t.file}`).join('\n'))
  const r = spawnSync(
    'bash',
    ['-c', `set -o pipefail; curl -sfL ${ARCHIVE} | tar xz -C ${DIR} --wildcards --strip-components=3 -T ${DIR}/muster.txt`],
    { stdio: 'inherit' },
  )
  if (r.status) throw new Error('Archiv unvollständig gelesen')
}
const jobs = []
/** gleichwertige Aussprachen: Kurs, Aufnahme */
const SAME = new Set(['shei shui', 'zhe zhei', 'na nei'])
let want = 'female'
for (const [zh, de] of rows) {
  // „你叫什么名字？你的名字？“: Satzzeichen bleiben am Wort
  const plain = zh.replace(/[^\u4e00-\u9fff]/g, ''),
    words = split(plain),
    list = takes.get(plain)
  if (!words || !list) {
    skip.push(`${zh} ${words ? 'keine Aufnahme' : 'unbekanntes Wort'}`)
    continue
  }
  const tokens = []
  let at = 0
  for (const w of words) {
    at = zh.indexOf(w[0], at) + w.length
    let t = w
    while (zh[at] && !/[\u4e00-\u9fff]/.test(zh[at])) t += zh[at++]
    tokens.push(t)
  }
  if (tokens.join('') !== zh) {
    skip.push(`${zh} Zeichensetzung`)
    continue
  }
  // Hochchinesisch aus dem Norden bevorzugt, Frauen- und Männerstimmen im Wechsel
  const score = (t) => {
    const s = speaker.get(t.file.slice(0, 7))
    return (s?.accent === 'north' ? 2 : 0) + (s?.sex === want ? 1 : 0)
  }
  // Nur Aufnahmen, die Laut für Laut dem Kurs-Pinyin entsprechen. Abweichungen sind Aussprachefehler oder eine andere Lesart.
  const own = tokens.flatMap((t) => {
    const w = DICT.get(bare(t))
    return spoken(w.syls, w.hanzi).map((x, k) => ({ base: x.base.replace(/(?<=.{2})r$/, ''), tone: x.tone, dict: w.syls[k].tone }))
  })
  const heard = (t) =>
    t.py
      .map((x) => ({
        base: x
          .slice(0, -1)
          .replace(/^([nl])v/, '$1ü')
          .replace(/(?<=.{2})r$/, ''),
        tone: Number(x.at(-1)),
      }))
      .filter((x, i) => !(x.base === 'er' && plain[i] === '儿' && own.length < plain.length))
  const wrong = (t) => {
    const h = heard(t)
    if (h.length !== own.length) return 'Länge'
    const k = h.findIndex((x, i) => x.base !== own[i].base && !SAME.has(`${own[i].base} ${x.base}`))
    if (k >= 0) return `${own[k].base} klingt wie ${h[k].base}`
    // Tonwandel über Wortgrenzen (3+3, 不, 一) und leichte Silben sind erlaubt
    const m = h.findIndex(
      (x, i) =>
        x.tone !== own[i].tone &&
        x.tone !== own[i].dict &&
        x.tone !== 5 &&
        own[i].tone !== 5 &&
        !(own[i].dict === 3 && x.tone === 2) &&
        !/^(bu|yi)$/.test(x.base),
    )
    return m >= 0 ? `Ton ${own[m].base}${own[m].tone} klingt wie ${h[m].tone}` : ''
  }
  const good = list.filter((t) => !wrong(t))
  if (!good.length) {
    skip.push(`${zh} ${wrong(list[0])}`)
    continue
  }
  const take = good.sort((a, b) => score(b) - score(a))[0]
  const sex = speaker.get(take.file.slice(0, 7))?.sex ?? '?'
  want = sex === 'female' ? 'male' : 'female'
  jobs.push({ zh, de, tokens, unit: Math.max(...words.map((w) => DICT.get(w).unit)), take, sex })
}
const out = {},
  secs = []
for (let i = 0; i < jobs.length; i += 12)
  await Promise.all(
    jobs.slice(i, i + 12).map(async ({ take }) => {
      const wav = wavOf(take),
        mp3 = wav.replace('.wav', '.mp3')
      // Stille an Anfang und Ende weg, Lautstärke angleichen
      const trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08'
      if (!existsSync(mp3))
        await run('ffmpeg', [
          '-v',
          'error',
          '-y',
          '-i',
          wav,
          '-af',
          `${trim},areverse,${trim},areverse,loudnorm=I=-18:TP=-2`,
          '-ar',
          '24000',
          '-ac',
          '1',
          '-b:a',
          '40k',
          mp3,
        ])
    }),
  )
for (const { zh, take } of jobs) {
  const mp3 = `${DIR}/${take.file.replace('.wav', '.mp3')}`
  out[zh] = readFileSync(mp3).toString('base64')
  secs.push(Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).stdout.toString()))
}
writeFileSync('data/voices.json', JSON.stringify(out))
jobs.sort((a, b) => a.unit - b.unit)
writeFileSync(
  'js/content/voices.js',
  `// Erzeugt von scripts/build-voices.js, nicht von Hand ändern.\nexport default [\n${jobs.map((j) => JSON.stringify({ tokens: j.tokens, de: j.de, unit: j.unit })).join(',\n')}\n]\n`,
)
writeVersions()
console.log({
  saetze: jobs.length,
  frauen: jobs.filter((j) => j.sex === 'female').length,
  sprecher: new Set(jobs.map((j) => j.take.file.slice(0, 7))).size,
  kuerzester: Math.min(...secs),
  laengster: Math.max(...secs),
  KB: Math.round(JSON.stringify(out).length / 1024),
  skip,
})
