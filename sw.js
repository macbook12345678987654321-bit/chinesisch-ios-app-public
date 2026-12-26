// Service Worker: macht Tonfall offline nutzbar und holt neue Fassungen.
//
// Aktualisieren ohne Versionsnummer: Bei jedem Start (und beim Zurückkehren in die App) werden alle
// Programmdateien mit dem Server verglichen. Weicht eine ab, entsteht eine komplette neue Fassung in einem
// eigenen Cache. Erst wenn sie vollständig ist, gilt sie, und zwar ab dem nächsten Laden der Seite.
// Die großen Pakete in data/ tragen ihre Prüfsumme in der Adresse (js/lib/data.js) und ändern sich nie.
//
// Neue Dateien der App gehören in diese Liste. `npm test` meldet, wenn eine fehlt.
const FILES = [
  './', 'sw.js', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'css/style.css', 'js/main.js',
  'js/content/blocks.js', 'js/content/course.js', 'js/content/generated.js', 'js/content/questions.js', 'js/content/shapes.js', 'js/content/signs.js', 'js/content/units.js', 'js/content/units2.js', 'js/content/units3.js', 'js/content/talks.js', 'js/content/voices.js',
  'js/lib/audio.js', 'js/lib/blocks.js', 'js/lib/data.js', 'js/lib/exercises.js', 'js/lib/html.js', 'js/lib/ink.js', 'js/lib/learn.js', 'js/lib/mic.js', 'js/lib/offline.js', 'js/lib/pinyin.js', 'js/lib/pitch.js', 'js/lib/signs.js', 'js/lib/srs.js', 'js/lib/store.js', 'js/lib/strokes.js',
  'js/ui/App.js', 'js/ui/Blocks.js', 'js/ui/Course.js', 'js/ui/Draw.js', 'js/ui/Learn.js', 'js/ui/Options.js', 'js/ui/Practice.js', 'js/ui/Review.js', 'js/ui/Say.js', 'js/ui/Session.js', 'js/ui/Signs.js', 'js/ui/Talks.js', 'js/ui/Tones.js', 'js/ui/Write.js', 'js/ui/bits.js',
  'js/vendor/hanzi-writer.js', 'js/vendor/htm.js', 'js/vendor/preact-hooks.js', 'js/vendor/preact.js', 'js/vendor/ts-fsrs.js',
]
const url = (path) => new URL(path, self.registration.scope).href
const HOME = url('./'), DATA = 'tonfall-daten', POINTER = 'tonfall-zeiger', APP = 'tonfall-app-'
const DONE = url('__vollstaendig'), CURRENT = url('__aktuell')

/** Name der neuesten vollständigen Fassung */
async function newest() {
  const names = (await caches.keys()).filter((n) => n.startsWith(APP)).sort().reverse()
  for (const n of names) if (await (await caches.open(n)).match(DONE)) return n
  return null
}
const current = async () => (await (await (await caches.open(POINTER)).match(CURRENT))?.text()) ?? null

const same = (a, b) => {
  if (a.byteLength !== b.byteLength) return false
  const x = new Uint8Array(a), y = new Uint8Array(b)
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false
  return true
}

let checking = null
const check = (installing = false) => (checking ??= build(installing).finally(() => { checking = null }))

async function build(installing) {
  const oldName = await newest(), old = oldName && (await caches.open(oldName))
  const files = await Promise.all(FILES.map(async (path) => {
    const res = await fetch(url(path), { cache: 'no-cache' })
    if (!res.ok || res.redirected) throw new Error(`${path}: ${res.status}`)
    const body = await res.arrayBuffer(), before = await old?.match(url(path))
    return { path, body, type: res.headers.get('content-type') ?? '', changed: !before || !same(body, await before.arrayBuffer()) }
  }))
  if (!files.some((f) => f.changed)) return
  // Hat sich diese Datei geändert, kennt nur ihr Nachfolger die richtige Dateiliste. Er baut die Fassung beim Einrichten.
  if (!installing && files.find((f) => f.path === 'sw.js').changed) return void (await self.registration.update())

  const name = APP + String(Date.now()).padStart(15, '0'), cache = await caches.open(name)
  try {
    for (const f of files) await cache.put(url(f.path), new Response(f.body, { headers: { 'content-type': f.type } }))
    await cache.put(DONE, new Response('ja'))
  } catch (e) {
    await caches.delete(name)
    throw e
  }
  await tidy()
  if (old) for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage('neue-fassung')
}

/** Löscht Fassungen, die älter als die neueste vollständige sind und nicht gerade benutzt werden. Jüngere entstehen womöglich gerade erst. */
async function tidy() {
  const best = await newest(), used = await current()
  if (best) for (const n of await caches.keys()) if (n.startsWith(APP) && n < best && n !== used) await caches.delete(n)
}

self.addEventListener('install', (e) => {
  self.skipWaiting()
  e.waitUntil(check(true))
})
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('message', (e) => {
  if (e.data === 'pruefen') e.waitUntil(check().catch(() => {}))
  // Die Seite fragt nach dem Start nach: War die neue Fassung schneller fertig als sie, ging die Meldung ins Leere.
  if (e.data === 'stand') e.waitUntil((async () => {
    const used = await current()
    if (used && used !== (await newest())) e.source?.postMessage('neue-fassung')
  })())
})

async function page(request) {
  const name = await newest(), hit = name && (await (await caches.open(name)).match(HOME))
  if (!hit) return fetch(request)
  await (await caches.open(POINTER)).put(CURRENT, new Response(name)) // Ab jetzt kommen alle Dateien aus dieser Fassung.
  await tidy()
  return hit
}
async function data(request) {
  const cache = await caches.open(DATA), hit = await cache.match(request.url)
  if (hit) return hit
  const res = await fetch(request)
  if (res.ok) await cache.put(request.url, res.clone()).catch(() => {}) // Speicher voll: trotzdem ausliefern
  return res
}
async function file(request) {
  for (const name of [await current(), await newest()]) {
    const hit = name && (await caches.has(name)) && (await (await caches.open(name)).match(request.url, { ignoreSearch: true }))
    if (hit) return hit
  }
  return fetch(request)
}

self.addEventListener('fetch', (e) => {
  const { request } = e, u = new URL(request.url)
  if (request.method !== 'GET' || !request.url.startsWith(HOME)) return
  const path = u.pathname.slice(new URL(HOME).pathname.length)
  if (request.mode === 'navigate') {
    if (path !== '' && path !== 'index.html') return
    e.respondWith(page(request))
    e.waitUntil(check().catch(() => {}))
  } else if (path.startsWith('data/') && u.searchParams.has('v')) e.respondWith(data(request))
  else if (FILES.includes(path) && path !== 'sw.js') e.respondWith(file(request))
})
