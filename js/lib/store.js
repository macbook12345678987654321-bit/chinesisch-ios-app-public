import { useEffect, useState } from '../vendor/preact-hooks.js'

/**
 * Der gesamte Lernstand. Im Betrieb liegt er im Arbeitsspeicher, jede Änderung geht sofort in die IndexedDB.
 *   v          1
 *   cards      { 'r:好': FSRS-Karte }   r = lesen, l = hören, p = Pinyin schreiben; due und last_review sind ISO-Zeiten
 *   lessons    { '3-2': '2026-12-25' }   Einheit-Lektion -> Datum
 *   confusion  { '2>3': 4 }              gehörter > geantworteter Ton -> Anzahl
 *   days       { '2026-12-25': 40 }      Antworten je Tag
 *                                        dazu 'z:好' und 'w:你好' aus „Aufbau lernen“ (js/lib/learn.js)
 *                                        und 's:好': '2026-12-25 ok' oder '… no' aus „Aus dem Kopf“
 *   settings   { pinyin: 'immer' | 'tippen', colors: true, build und draw: 'z' | 'w' | 'zw', hints: false }
 *   backup     '2026-12-25' oder ''      letzte Sicherung
 */
const empty = () => ({ v: 1, cards: {}, lessons: {}, confusion: {}, days: {}, settings: { pinyin: 'immer', colors: true, build: 'z', draw: 'z', hints: false }, backup: '' })

const isObj = (x) => typeof x === 'object' && x !== null && !Array.isArray(x)

/** Prüft einen Lernstand und ergänzt Fehlendes. Wirft bei fremden Daten. */
function checked(d) {
  if (!isObj(d) || d.v !== 1 || !['cards', 'lessons', 'confusion', 'days'].every((k) => isObj(d[k]))) throw new Error('Das ist keine Tonfall-Sicherung.')
  for (const c of Object.values(d.cards)) if (!isObj(c) || Number.isNaN(Date.parse(String(c.due)))) throw new Error('Die Sicherung ist beschädigt.')
  const e = empty()
  const { cards, lessons, confusion, days } = d
  const s = isObj(d.settings) ? d.settings : {}
  return {
    ...e, cards, lessons, confusion, days,
    settings: { pinyin: s.pinyin === 'tippen' ? 'tippen' : 'immer', colors: s.colors !== false, build: ['z', 'w', 'zw'].includes(s.build) ? s.build : 'z', draw: ['z', 'w', 'zw'].includes(s.draw) ? s.draw : 'z', hints: s.hints === true },
    backup: typeof d.backup === 'string' ? d.backup : '',
  }
}
/** Liest eine Sicherungsdatei. */
export function decode(json) {
  let d
  try {
    d = JSON.parse(json)
  } catch {
    throw new Error('Das ist keine Tonfall-Sicherung.')
  }
  return checked(d)
}

// --- IndexedDB: Karten einzeln, der Rest je Feld ein Eintrag. So wird pro Antwort nur wenig geschrieben. ---
const OTHERS = ['lessons', 'confusion', 'days', 'settings', 'backup']
let db = null
const open = () =>
  new Promise((ok, fail) => {
    const r = indexedDB.open('tonfall', 1)
    r.onupgradeneeded = () => {
      r.result.createObjectStore('cards')
      r.result.createObjectStore('state')
    }
    r.onsuccess = () => {
      const d = r.result
      // iOS kappt die Verbindung manchmal im Hintergrund; beim nächsten Schreiben wird neu geöffnet.
      d.onclose = () => { if (db === d) db = null }
      d.onversionchange = () => d.close()
      ok(d)
    }
    r.onerror = () => fail(r.error)
  })
const wait = (r) => new Promise((ok, fail) => { r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error) })

async function read(d) {
  const tx = d.transaction(['cards', 'state']), c = tx.objectStore('cards'), s = tx.objectStore('state')
  const [ids, cards, ...rest] = await Promise.all([wait(c.getAllKeys()), wait(c.getAll()), ...OTHERS.map((k) => wait(s.get(k)))])
  if (rest.every((x) => x === undefined) && !ids.length) return null
  const out = { ...empty(), cards: Object.fromEntries(ids.map((id, i) => [id, cards[i]])) }
  OTHERS.forEach((k, i) => { if (rest[i] !== undefined) out[k] = rest[i] })
  return out
}
/** Schreibt die Unterschiede zwischen zwei Ständen in einer Transaktion: ganz oder gar nicht. */
function write(d, from, to) {
  return new Promise((ok, fail) => {
    const tx = d.transaction(['cards', 'state'], 'readwrite'), c = tx.objectStore('cards'), s = tx.objectStore('state')
    tx.oncomplete = () => ok()
    tx.onabort = tx.onerror = () => fail(tx.error)
    if (from.cards !== to.cards) {
      for (const id in to.cards) if (to.cards[id] !== from.cards[id]) c.put(to.cards[id], id)
      for (const id in from.cards) if (!(id in to.cards)) c.delete(id)
    }
    for (const k of OTHERS) if (from[k] !== to[k]) s.put(to[k], k)
  })
}

let state = empty()
let saved = state // Stand, der sicher in der Datenbank liegt
let queue = null
export let storageOk = true
const subs = new Set()
const notify = () => subs.forEach((f) => f())

/** Schreibt so lange, bis alles gesichert ist. Neue Änderungen während des Schreibens kommen direkt danach dran. */
async function flush() {
  let failed = 0
  while (saved !== state) {
    const target = state
    try {
      db ??= await open()
      await write(db, saved, target)
      saved = target
      failed = 0
      if (!storageOk) { storageOk = true; notify() }
    } catch {
      db = null
      if (++failed > 2) { storageOk = false; notify(); return }
    }
  }
}
/** Wartet, bis alle Änderungen gespeichert sind. */
export const settled = () => queue ?? Promise.resolve()
const persist = () => { queue ??= flush().finally(() => { queue = null }) }

/** Lädt den Lernstand. Muss vor dem ersten Zeichnen fertig sein. */
export async function loadState() {
  try {
    db = await open()
    const found = await read(db)
    if (found) {
      try {
        state = saved = checked(found)
      } catch {
        // Unlesbar: beiseitelegen statt überschreiben
        await new Promise((ok) => { const tx = db.transaction('state', 'readwrite'); tx.objectStore('state').put(found, 'defekt'); tx.oncomplete = tx.onabort = ok })
        saved = found
        persist()
      }
      return
    }
  } catch {
    storageOk = false
  }
  // Frühere Fassungen speicherten im localStorage: einmalig übernehmen.
  try {
    const old = localStorage.getItem('tonfall')
    if (!old) return
    state = decode(old)
    persist()
    await settled()
    if (storageOk) localStorage.removeItem('tonfall')
  } catch { /* kein alter Stand */ }
}

export const getState = () => state
export function update(patch) {
  state = { ...state, ...patch(state) }
  persist()
  notify()
}
export const replaceState = (s) => update(() => s)
export const reset = () => update(empty)
export function useStore() {
  const [, redraw] = useState(0), drawn = state
  useEffect(() => {
    if (state !== drawn) redraw((n) => n + 1) // Änderung zwischen Zeichnen und Anmelden
    const f = () => redraw((n) => n + 1)
    subs.add(f)
    return () => subs.delete(f)
  }, [])
  return state
}

/** Lokales Datum als Schlüssel */
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const countAnswer = () => update((s) => ({ days: { ...s.days, [dayKey()]: (s.days[dayKey()] ?? 0) + 1 } }))
