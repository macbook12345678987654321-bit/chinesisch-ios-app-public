import { useEffect, useState } from '../vendor/preact-hooks.js'
import { dataUrl } from './data.js'

const CACHE = 'tonfall-daten' // derselbe Name wie in sw.js
/** Reihenfolge des Vorladens: Der Anfang des Kurses zuerst. */
export const ORDER = ['words1', 'speech1', 'syllables', 'talks', 'voices', 'strokes', 'words2', 'speech2', 'words3', 'speech3']

let status = { have: 0, all: ORDER.length, update: false, failed: false, off: false }
const subs = new Set()
const set = (x) => { status = { ...status, ...x }; subs.forEach((f) => f()) }
export function useOffline() {
  const [, redraw] = useState(0)
  useEffect(() => { const f = () => redraw((n) => n + 1); subs.add(f); f(); return () => subs.delete(f) }, [])
  return status
}

/** Legt alle Datenpakete ab, die noch fehlen, und räumt veraltete weg. */
let loading = false
async function loadData() {
  if (loading) return
  loading = true
  set({ failed: false })
  try {
    const cache = await caches.open(CACHE), want = ORDER.map(dataUrl)
    let have = 0
    for (const url of want) {
      if (!(await cache.match(url))) await cache.add(url)
      set({ have: ++have })
    }
    for (const r of await cache.keys()) if (!want.includes(r.url)) await cache.delete(r)
  } catch { set({ failed: true }) }
  loading = false
}

export async function startOffline() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return set({ off: true })
  const sw = navigator.serviceWorker
  sw.addEventListener('message', (e) => { if (e.data === 'neue-fassung') set({ update: true }) })
  try {
    await sw.register(new URL('../../sw.js', import.meta.url), { scope: new URL('../../', import.meta.url).pathname, updateViaCache: 'none' })
  } catch { return set({ off: true }) }
  // Eine App auf dem Home-Bildschirm wird selten neu gestartet, deshalb auch beim Zurückkehren nachsehen.
  let last = Date.now()
  const again = () => {
    if (document.visibilityState !== 'visible' || !navigator.onLine) return
    if (status.have < status.all) void loadData()
    if (Date.now() - last < 30000) return
    last = Date.now()
    sw.controller?.postMessage('pruefen')
  }
  document.addEventListener('visibilitychange', again)
  addEventListener('online', () => { last = 0; again() })
  await sw.ready
  sw.controller?.postMessage('stand')
  await loadData()
}
