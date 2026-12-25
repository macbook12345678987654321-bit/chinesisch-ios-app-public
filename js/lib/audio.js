import { levelOf } from '../content/course.js'
import { dataUrl } from './data.js'

export const packOf = (w) => `words${levelOf(w)}`
const speechOf = (w) => (w.talk ? 'talks' : w.name ? 'speech1' : `speech${levelOf(w)}`)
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

// iOS erlaubt Ton erst nach einer Berührung: Das erste Antippen schaltet die Wiedergabe frei.
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
if (el)
  addEventListener(
    'click',
    () => {
      if (!release) {
        el.src = SILENCE
        el.play().catch(() => {})
      }
    },
    { once: true, capture: true },
  )

let run = 0 // jede neue Wiedergabe beendet die vorige
let release = null
export function stop() {
  run++
  release?.()
  el?.pause()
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
    // Notbremse, falls Safari das Ende nicht meldet
    const limit = setTimeout(end, 8000 + ((buf.byteLength ?? buf.size) / RATE / speed) * 1300)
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

const clipOf = async (packName, key) => {
  const b = (await pack(packName))[key]
  if (!b) throw new Error(`Aufnahme fehlt: ${key}`)
  return bytes(b)
}

/** Wort: Aufnahme eines Menschen; wo es keine gibt, eine Computerstimme aus den Satzpaketen. */
export async function playWord(w) {
  stop()
  const id = run
  const b = w.name || w.talk ? null : (await pack(packOf(w)))[w.hanzi]
  await playBuffer(b ? bytes(b) : await clipOf(speechOf(w), w.hanzi), id)
}
export async function playKey(name, key) {
  stop()
  const id = run
  await playBuffer(await clipOf(name, key), id)
}
export async function playRaw(buf, type) {
  stop()
  await playBuffer(buf, run, type)
}

/** Ein ganzer Satz am Stück. Liefert false, wenn etwas anderes dazwischenkam. */
export async function playSentence(s, speed = 1) {
  stop()
  const id = run
  await playBuffer(await clipOf(s.pack, s.key), id, 'audio/mpeg', speed)
  return id === run
}

// Die Satzaufnahmen haben eine feste Bitrate von 32 kbit/s: 96 Byte sind ein Rahmen von 24 ms.
const RATE = 4000
const PAUSE = '//NExAAAAANIAAAAAExBTUUzLjEwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
/** Mehrere Sätze als eine einzige Tonspur: ein Tippen genügt, und das iPhone kann mittendrin nichts abschneiden. */
export async function playLines(lines, speed = 1, onLine) {
  stop()
  const id = run
  const pause = new Uint8Array(bytes(PAUSE))
  const parts = [],
    starts = []
  let size = 0
  for (const l of lines) {
    const b = new Uint8Array(await clipOf(l.pack, l.key))
    starts.push(size / RATE)
    parts.push(b)
    size += b.length
    for (let i = 0; i < 18; i++) parts.push(pause), (size += pause.length)
  }
  if (id !== run) return
  let now = -1
  const tick = () => {
    if (id !== run) return
    const i = starts.findLastIndex((t) => t <= el.currentTime + 0.02)
    if (i !== now && i >= 0) onLine?.((now = i))
  }
  el?.addEventListener('timeupdate', tick)
  try {
    await playBuffer(new Blob(parts), id, 'audio/mpeg', speed)
  } finally {
    el?.removeEventListener('timeupdate', tick)
    if (id === run) onLine?.(null)
  }
}
export const quiet = (p) => void p.catch(() => {})
