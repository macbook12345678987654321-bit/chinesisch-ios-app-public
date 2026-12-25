// Spricht alle Kurssätze, Dialoge und Gespräche und packt sie nach data/speech1-3.json und data/talks.json.
// Aufruf: node scripts/build-speech.js   (braucht python3 mit onnxruntime, sherpa-onnx, pypinyin, scipy sowie ffmpeg)
// Modelle in .cache: kokoro/ von onnx-community/Kokoro-82M-v1.1-zh-ONNX (model.onnx, tokenizer.json, voices/),
// sensevoice/ von csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17 (model.int8.onnx, tokens.txt)
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import generated from '../js/content/generated.js'
import { bare, DICT, EXTRA, levelOf, NAME_WORDS, TALKS, UNITS, WORDS } from '../js/content/course.js'
import { spoken } from '../js/lib/pinyin.js'
import { writeVersions } from './data-versions.js'

const DIR = '.cache/speech'
const PYTHON = process.env.PYTHON ?? 'python3'
/** Jede Figur behält überall ihre Stimme (zf = Frau, zm = Mann). */
const CAST = {
  安娜: 'zf_001', 李明: 'zm_010', 小雨: 'zf_059', 小王: 'zm_012', 妈妈: 'zf_032', 儿子: 'zm_041', 奶奶: 'zf_022', 爷爷: 'zm_009', 老师: 'zm_031', 学生: 'zf_017',
  医生: 'zm_031', 经理: 'zf_048', A: 'zm_100', B: 'zf_017', 店员: 'zm_100', 司机: 'zm_009', 服务员: 'zf_048', 路人: 'zm_031', 快递员: 'zm_009', 前台: 'zf_048', 房东: 'zf_032', 理发师: 'zm_009', 乘客: 'zm_020',
}
const SOLO = ['zf_001', 'zm_010', 'zf_059', 'zm_012']
const WORD = ['zf_059', 'zf_032', 'zm_010', 'zf_048']
const MARK = { '，': ',', '。': '.', '！': '!', '？': '?', '、': ',', '：': ':', '…': '…', '“': '“', '”': '”', ',': ',', '.': '.', '!': '!', '?': '?', ':': ':' }

/** Vollverben, nach denen 过 unbetont ist („schon einmal“) */
const PAST = new Set('去 来 吃 喝 看 看见 见 听 听说 学 学习 坐 做 玩 住 到 说 读 写 用 买 问 想 打 参加 穿 试 骑 养 找'.split(' '))

/** Wörter mit den tatsächlich gesprochenen Tönen im Satz, dazwischen Satzzeichen. */
export function script(tokens) {
  const out = []
  const words = tokens.map((t) => ({ t, h: bare(t), w: DICT.get(bare(t)) }))
  words.forEach(({ t, h, w }, i) => {
    const lead = t.slice(0, t.indexOf(h[0] ?? ''))
    for (const c of lead) if (MARK[c]) out.push(MARK[c])
    if (h) {
      if (!w) throw new Error(`Unbekannt: ${h}`)
      let s = spoken(w.syls, w.hanzi).map((x) => ({ ...x }))
      const prev = words[i - 1],
        after = words[i + 1]
      if (h === '过' && prev && prev.h === prev.t && PAST.has(prev.h)) s[0].tone = 5
      if (h === '长' && prev?.h === '头发') s = [{ base: 'zhang', tone: 3 }] // wachsen
      if (h === '得' && after && ['睡觉', '走'].includes(after.h)) throw new Error(`得 als „müssen“? ${tokens.join('')}`)
      out.push(s)
    }
    for (const c of h ? t.slice(t.indexOf(h) + h.length) : t.slice(lead.length)) if (MARK[c]) out.push(MARK[c])
  })
  // Tonwandel über Wortgrenzen, solange kein Satzzeichen dazwischensteht
  const hs = words.filter((x) => x.h).map((x) => x.h)
  let k = -1
  out.forEach((s, i) => {
    if (typeof s === 'string') return
    k++
    const next = out[i + 1]
    if (!next || typeof next === 'string') return
    const last = s.at(-1),
      first = next[0]
    if (hs[k] === '不') last.tone = first.tone === 4 ? 2 : 4
    else if (hs[k] === '一' && !/^[第十百千]$/.test(hs[k - 1] ?? '') && !/^[月号点一二三四五六七八九十]$/.test(hs[k + 1])) last.tone = first.tone === 4 || hs[k + 1] === '个' ? 2 : 4
    else if (last.tone === 3 && first.tone === 3 && (s.length === 1 || next.length === 1)) last.tone = 2
  })
  return out.filter((x, i) => !(typeof x === 'string' && typeof out[i - 1] === 'string' && x === out[i - 1]))
}

const jobs = new Map()
function add(pack, key, tokens, voice, speed, alt) {
  const words = script(tokens),
    text = tokens.join('')
  const id = createHash('sha256').update(JSON.stringify([words, voice, speed])).digest('hex').slice(0, 16)
  jobs.set(`${pack} ${key}`, { pack, key, id, text, voice, speed, words, alt })
}
const pick = (text) => SOLO[createHash('sha256').update(text).digest()[0] % SOLO.length]
for (const u of UNITS) {
  for (const s of u.sentences) add(s.pack, s.key, s.tokens, pick(s.key), 0.85, SOLO)
  for (const l of u.dialog) add(l.pack, l.key, l.tokens, CAST[l.who], 0.9)
}
for (const t of TALKS) for (const l of t.dialog) add(l.pack, l.key, l.tokens, CAST[l.who], 0.95)
for (const w of WORDS) if (generated.synth.includes(w.hanzi)) add(`speech${levelOf(w)}`, w.hanzi, [w.hanzi], 'zf_001', 0.8, WORD)
for (const w of NAME_WORDS) add('speech1', w.hanzi, [w.hanzi], 'zf_001', 0.8, WORD)
for (const w of EXTRA) add('talks', w.hanzi, [w.hanzi], 'zf_001', 0.8, WORD)

if (process.argv.includes('--liste')) {
  for (const j of jobs.values()) console.log(j.text, j.words.map((w) => (typeof w === 'string' ? w : w.map((s) => s.base + s.tone).join(''))).join(' '))
  process.exit()
}
mkdirSync(DIR, { recursive: true })
const list = [...new Map([...jobs.values()].map((j) => [j.id, j])).values()]
writeFileSync(`${DIR}/jobs.json`, JSON.stringify(list))
{
  const r = spawnSync(PYTHON, ['scripts/speech.py', `${DIR}/jobs.json`], { stdio: 'inherit' })
  if (r.status) throw new Error('Spracherzeugung abgebrochen')
}
const packs = {}
for (const j of jobs.values()) (packs[j.pack] ??= {})[j.key] = readFileSync(`${DIR}/${j.id}.mp3`).toString('base64')
for (const [name, p] of Object.entries(packs)) writeFileSync(`data/${name}.json`, JSON.stringify(p))
writeVersions()
const notes = list.map((j) => JSON.parse(readFileSync(`${DIR}/${j.id}.json`, 'utf8')))
console.log({ aufnahmen: jobs.size, fehlerfrei: notes.filter((n) => !n.fehler).length, MB: Object.fromEntries(Object.entries(packs).map(([k, p]) => [k, +(JSON.stringify(p).length / 1e6).toFixed(1)])) })
for (const n of notes.filter((n) => n.fehler)) console.log(n.fehler, n.text, '→', n.gehört, n.voice)
