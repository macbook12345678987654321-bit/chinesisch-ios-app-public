import { bare, DICT, levelOf } from '../content/course.js'
import { dataUrl } from './data.js'
import { spoken } from './pinyin.js'

export const packOf = (w) => (w.name ? 'syllables' : `words${levelOf(w)}`)
const packs = {}
export function pack(name) {
  return (packs[name] ??= fetch(dataUrl(name))
    .then((r) => {
      if (!r.ok) throw new Error(`Audio ${name}: ${r.status}`)
      return r.json()
    })
    .catch((e) => {
      delete packs[name]
      throw e
    }))
}

export function bytes(b64) {
  const s = atob(b64),
    a = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i)
  return a.buffer
}

// iPhone: Ein <audio>-Element spielt, anders als Web Audio, auch bei stummgeschaltetem Telefon.
// Es bleibt nach dem ersten Tippen freigeschaltet, deshalb wird immer dasselbe benutzt.
const el = typeof Audio === 'undefined' ? null : new Audio()

export function session(type) {
  const s = navigator.audioSession
  if (s)
    try {
      s.type = type
    } catch {
      /* ältere iOS-Version */
    }
}

// iOS erlaubt Ton erst nach einer Berührung: Das erste Antippen schaltet Aufnahmen und Computerstimme frei.
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
if (el)
  addEventListener(
    'click',
    () => {
      if (!release) {
        el.src = SILENCE
        el.play().catch(() => {})
      }
      if ('speechSynthesis' in globalThis && !speechSynthesis.speaking) speechSynthesis.speak(new SpeechSynthesisUtterance(''))
    },
    { once: true, capture: true },
  )

let run = 0 // jede neue Wiedergabe beendet die vorige
let release = null
export function stop() {
  run++
  release?.()
  el?.pause()
  if ('speechSynthesis' in globalThis) speechSynthesis.cancel()
}

function playBuffer(buf, id, type = 'audio/mpeg', speed = 1) {
  return new Promise((done, fail) => {
    if (!el || id !== run) return done()
    const url = URL.createObjectURL(new Blob([buf], { type }))
    // Bewusst kein onpause: Das Ereignis der vorigen Wiedergabe kommt verspätet und würde diese hier beenden.
    const end = () => {
      if (release !== end) return
      release = null
      clearTimeout(limit)
      el.onended = el.onerror = null
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      done()
    }
    const limit = setTimeout(end, 8000)
    release = end
    el.src = url
    el.defaultPlaybackRate = el.playbackRate = speed // Tonhöhe bleibt dabei erhalten
    el.onended = end
    el.onerror = () => {
      if (release === end) {
        fail(new Error('Audio nicht abspielbar'))
        end()
      }
    }
    el.play().catch((e) => {
      if (release === end) {
        fail(e)
        end()
      }
    })
  })
}

let voice = null
function findVoice() {
  if (!('speechSynthesis' in globalThis)) return null
  const v = speechSynthesis.getVoices().filter((x) => /^(zh|cmn)[-_](CN|Hans)/i.test(x.lang))
  return (voice = v.find((x) => /premium|enhanced|erweitert/i.test(x.name + x.voiceURI)) ?? v.find((x) => x.localService) ?? v[0] ?? null)
}
if ('speechSynthesis' in globalThis) {
  findVoice()
  speechSynthesis.addEventListener?.('voiceschanged', findVoice)
}

let speaking = null
function tts(text, id, rate, pitch = 1) {
  return new Promise((done) => {
    if (id !== run) return done()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'zh-CN'
    u.voice = voice
    u.rate = rate
    u.pitch = pitch
    const end = () => {
      clearTimeout(limit)
      if (speaking === u) speaking = null
      done()
    }
    const limit = setTimeout(end, 1500 + text.length * 900)
    u.onend = u.onerror = end
    speaking = u // Safari verwirft sonst laufende Ansagen samt Ende-Ereignis
    speechSynthesis.speak(u)
  })
}

async function human(w, id) {
  const b = (await pack(packOf(w)))[w.hanzi]
  if (!b) return false
  await playBuffer(bytes(b), id)
  return true
}
async function chain(w, id) {
  const p = await pack('syllables')
  for (const s of spoken(w.syls, w.hanzi)) {
    const b = p[s.base + (s.tone === 5 ? 1 : s.tone)]
    if (b && id === run) await playBuffer(bytes(b), id)
  }
}

/** Wort: echte Aufnahme, sonst Systemstimme, sonst Einzelsilben. */
export async function playWord(w) {
  stop()
  const id = run
  if (await human(w, id)) return
  if (voice ?? findVoice()) return tts(w.hanzi, id, 0.8)
  return chain(w, id)
}
export async function playKey(name, key) {
  stop()
  const id = run
  const b = (await pack(name))[key]
  if (b) await playBuffer(bytes(b), id)
}
export async function playRaw(buf, type) {
  stop()
  await playBuffer(buf, run, type)
}

/** Satz: Systemstimme (natürliche Satzmelodie), sonst Wort für Wort. */
export async function playSentence(tokens, rate = 0.8) {
  stop()
  await say(tokens, run, rate)
}

/** Ganzer Satz, von einem Menschen gesprochen. false = unterbrochen */
export async function playVoice(zh, speed = 1) {
  stop()
  const id = run
  const b = (await pack('voices'))[zh]
  if (!b) throw new Error('Aufnahme fehlt')
  await playBuffer(bytes(b), id, 'audio/mpeg', speed)
  return id === run
}

/** Satz aus echten Wortaufnahmen; nur Wörter ohne Aufnahme spricht die Computerstimme. Liefert false, wenn unterbrochen. */
export async function playHuman(tokens) {
  stop()
  const id = run
  for (const t of tokens) {
    const w = DICT.get(bare(t))
    if (id !== run) return false
    if (!w || (await human(w, id))) continue
    if (voice ?? findVoice()) await tts(w.hanzi, id, 0.8)
    else await chain(w, id)
  }
  return id === run
}

/** Dialog am Stück. Zwei Stimmlagen machen hörbar, wer spricht. */
export async function playLines(lines, rate = 0.8, onLine) {
  stop()
  const id = run
  const first = lines[0]?.who
  for (const [i, l] of lines.entries()) {
    if (id !== run) return
    onLine?.(i)
    await say(l.tokens, id, rate, l.who === first ? 1 : 1.35)
    if (id === run) await new Promise((r) => setTimeout(r, 350))
  }
  if (id === run) onLine?.(null)
}
async function say(tokens, id, rate, pitch = 1) {
  if (voice ?? findVoice()) return tts(tokens.join(''), id, rate, pitch)
  for (const t of tokens) {
    const w = DICT.get(bare(t))
    if (w && id === run && !(await human(w, id))) await chain(w, id)
  }
}
export const quiet = (p) => void p.catch(() => {})
