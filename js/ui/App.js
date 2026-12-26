import { html } from '../lib/html.js'
import { useEffect, useState } from '../vendor/preact-hooks.js'
import { levelOf, LEVELS, TALKS, UNITS, WORDS } from '../content/course.js'
import { pack, quiet, session } from '../lib/audio.js'
import { dialogRound, levelTest, listenRound, role, speakRound } from '../lib/exercises.js'
import { ORDER, useOffline } from '../lib/offline.js'
import { dueCards } from '../lib/srs.js'
import { dayKey, getState, storageOk, useStore } from '../lib/store.js'
import { go, Icon, ToneMark, Top } from './bits.js'
import { Course, nextLesson, UnitPage, Words } from './Course.js'
import { blockRound, gloss } from '../lib/blocks.js'
import { isSign, signRound } from '../lib/signs.js'
import { Block, Blocks } from './Blocks.js'
import { Dialogs, dialogKey, doneDialog, doneTalk, doneTest, reached, Round, talkKey } from './Practice.js'
import { Options } from './Options.js'
import { Review } from './Review.js'
import { DrawPage, DrawRound } from './Draw.js'
import { Learn, LearnRound } from './Learn.js'
import { Lesson } from './Session.js'
import { Speak, ToneDrill, Tones } from './Tones.js'
import { Talk, Talks } from './Talks.js'
import { Write } from './Write.js'

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true

function Home() {
  const s = useStore()
  const due = dueCards(s.cards).length,
    next = nextLesson(s)
  const learned = WORDS.filter((w) => s.cards[`r:${w.hanzi}`]).length
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 6 + i)
    return { d, n: s.days[dayKey(d)] ?? 0 }
  })
  const hear = UNITS.find((u) => s.lessons[`${u.no}-${u.lessons.length + 1}`]?.startsWith('2') && !s.lessons[dialogKey(u.no)])
  const talk = UNITS[reached(s) - 1].level > 1 && TALKS.find((t) => !s.lessons[talkKey(t.no)])
  const max = Math.max(30, ...week.map((x) => x.n))
  return html`<main class="home">
      <div class="hero">
        <div class="herotop"><h1>Tonfall</h1><button type="button" class="icon" aria-label="Einstellungen" onClick=${() => go('optionen')}><${Icon} n="gear" /></button></div>
        <svg viewBox="0 0 360 120" aria-hidden="true"><path d="M18 34H86" /><path d="M108 92C134 86 158 64 172 26" /><path d="M194 62C208 104 226 108 238 96S252 66 256 58" /><path d="M280 26C300 36 326 66 340 96" /></svg>
        <p>${due ? html`<b>${due}</b> ${due === 1 ? 'Karte ist' : 'Karten sind'} heute fällig` : learned ? 'Alles wiederholt für heute' : 'Vier Töne. Fang mit Hallo an.'}</p>
        ${
          due > 0
            ? html`<button type="button" class="primary" onClick=${() => go('wiederholen')}>Wiederholen</button>`
            : next &&
              html`<button type="button" class="primary" onClick=${() => go(`lektion-${next.u.no}-${next.no}`)}>${learned ? 'Neue Lektion' : 'Erste Lektion starten'}</button>`
        }
      </div>
      ${next && (due > 0 || learned > 0) && html`<button type="button" class="tile" onClick=${() => go(`lektion-${next.u.no}-${next.no}`)}><span><small>Als Nächstes im Kurs</small><b>${next.u.title}</b><small>Einheit ${next.u.no}, Lektion ${next.no}</small></span><${Icon} n="right" /></button>`}
      <button type="button" class="tile" onClick=${() => go('toene-einzeln')}><span><small>Zwei Minuten</small><b>Töne hören</b><small>15 kurze Fragen</small></span><span class="tilemarks">${[1, 2, 3, 4].map((t) => html`<${ToneMark} key=${t} tone=${t} size=${26} />`)}</span></button>
      ${hear && html`<button type="button" class="tile" onClick=${() => go(`dialog-${hear.no}`)}><span><small>Dialog verstehen</small><b>${hear.title}</b><small>Zuhören und zwei Fragen beantworten</small></span><${Icon} n="right" /></button>`}
      ${talk && html`<button type="button" class="tile" onClick=${() => go(`gespraech-${talk.no}`)}><span><small>Gespräch hören</small><b>${talk.title}</b><small>${talk.intro}</small></span><${Icon} n="right" /></button>`}
      <section><h2>Dein Wortschatz</h2>
        <ul class="bars levels">${LEVELS.map((l) => {
          const all = WORDS.filter((w) => w.hsk && levelOf(w) === l),
            n = all.filter((w) => s.cards[`r:${w.hanzi}`]).length
          return html`<li key=${l}><span>HSK ${l}</span><div><i style=${{ width: `${(n / all.length) * 100}%` }} /></div><b>${n} von ${all.length}</b></li>`
        })}</ul></section>
      <section><h2>Deine Woche</h2>
        <div class="week">${week.map(({ d, n }) => html`<div key=${d.toDateString()} aria-label=${`${d.toLocaleDateString('de-DE', { weekday: 'long' })}: ${n} Antworten`}><span>${n || ''}</span><i style=${{ height: `${(n / max) * 72}px` }} /><small>${d.toLocaleDateString('de-DE', { weekday: 'short' })}</small></div>`)}</div>
        <p class="muted">Eine Pause kostet dich nichts, die Wiederholungen warten.</p></section>
      ${ios && !installed && window.top === window && html`<section class="tip"><b>Als App aufs iPhone:</b> In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Danach läuft Tonfall ohne Internet, und dein Lernstand bleibt erhalten.</section>`}
      ${learned >= 20 && (!s.backup || Date.now() - Date.parse(s.backup) > 30 * 864e5) && html`<button type="button" class="tile" onClick=${() => go('optionen')}><span><small>${s.backup ? 'Letzte Sicherung vor über 30 Tagen' : 'Noch nie gesichert'}</small><b>Lernstand sichern</b><small>Als Datei, dauert ein paar Sekunden</small></span><${Icon} n="right" /></button>`}
      ${!storageOk && html`<p class="tip" role="alert">Dieser Browser speichert gerade nichts. Dein Fortschritt geht beim Schließen verloren.</p>`}
    </main>`
}

const TABS = [
  ['heute', 'Heute', 'home'],
  ['kurs', 'Kurs', 'course'],
  ['toene', 'Üben', 'tone'],
  ['schreiben', 'Schreiben', 'write'],
  ['woerter', 'Wörter', 'words'],
]

export function App() {
  const read = () => {
    try {
      return decodeURIComponent(location.hash.slice(1)) || 'heute'
    } catch {
      return 'heute'
    }
  }
  const [route, setRoute] = useState(read), offline = useOffline()
  useEffect(() => {
    const f = () => {
      setRoute(read())
      scrollTo(0, 0)
    }
    addEventListener('hashchange', f)
    setRoute(read()) // falls sich die Adresse seit dem ersten Zeichnen geändert hat
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => {
    session('playback')
    // Vorab in den Arbeitsspeicher: Auf dem iPhone darf zwischen Tippen und Ton keine lange Pause liegen.
    quiet(ORDER.filter((n) => n !== 'strokes').reduce((p, n) => p.then(() => pack(n)), Promise.resolve()))
    void navigator.storage?.persist?.().catch(() => {})
  }, [])

  const [name, a, b] = route.split('-'),
    u = UNITS[Number(a) - 1],
    no = Number(b)
  if (name === 'lektion' && u && no >= 1 && no <= u.lessons.length + 1) return html`<${Lesson} key=${route} unit=${u.no} no=${no} />`
  if (name === 'wiederholen') return html`<${Review} />`
  if (route === 'toene-einzeln') return html`<${ToneDrill} key="s" mode="single" />`
  if (route === 'toene-paare') return html`<${ToneDrill} key="p" mode="pair" />`
  if (name === 'nachsprechen') return html`<${Speak} />`
  if (route === 'saetze-hoeren')
    return html`<${Round} key=${route} title="Sätze hören" back="toene" make=${() => listenRound(reached(getState()))} />`
  if (route === 'saetze-sprechen')
    return html`<${Round} key=${route} title="Sätze sprechen" back="toene" make=${() => speakRound(reached(getState()))} />`
  if (name === 'dialog' && u)
    return html`<${Round} key=${route} title=${u.title} back=${`einheit-${u.no}`} make=${() => dialogRound(u)} onDone=${doneDialog(u)} next=${{ label: 'Jetzt mitsprechen', to: `rolle-${u.no}-0` }} />`
  const who = u && [...new Set(u.dialog.map((l) => l.who))][no]
  if (name === 'rolle' && who)
    return html`<${Round} key=${route} title=${`${u.title}: ${who}`} back=${`einheit-${u.no}`} make=${() => role(u, who)} />`
  const talk = TALKS[Number(a) - 1]
  if (name === 'gespraechsfragen' && talk)
    return html`<${Round} key=${route} title=${talk.title} back=${`gespraech-${talk.no}`} make=${() => dialogRound(talk)} onDone=${doneTalk(talk)} next=${TALKS[talk.no] && { label: 'Nächstes Gespräch', to: `gespraech-${talk.no + 1}` }} />`
  const part = talk && [...new Set(talk.dialog.map((l) => l.who))][no]
  if (name === 'gespraechsrolle' && part)
    return html`<${Round} key=${route} title=${`${talk.title}: ${part}`} back=${`gespraech-${talk.no}`} make=${() => role(talk, part)} />`
  if (name === 'aufbaurunde' && LEVELS.includes(Number(a)) && (b === 'neu' || b === 'alt')) return html`<${LearnRound} key=${route} level=${Number(a)} what=${b} />`
  if (name === 'auswendigrunde' && LEVELS.includes(Number(a))) return html`<${DrawRound} key=${route} level=${Number(a)} />`
  if (name === 'zeichenrunde' && LEVELS.includes(Number(a)))
    return html`<${Round} key=${route} title=${`Radikale und Klang HSK ${a}`} back="bausteine" make=${() => signRound(Number(a))} />`
  if (name === 'bausteinrunde' && LEVELS.includes(Number(a)))
    return html`<${Round} key=${route} title=${`Wortbausteine HSK ${a}`} back="bausteine" make=${() => blockRound(Number(a), levelOf)} />`
  if (name === 'test' && LEVELS.includes(Number(a)))
    return html`<${Round} key=${route} title=${`Stufentest HSK ${a}`} back="toene" make=${() => levelTest(Number(a))} onDone=${doneTest(Number(a))} />`
  const page = name === 'dialoge' ? html`<${Dialogs} />` : name === 'gespraeche' ? html`<${Talks} />` : name === 'gespraech' && talk ? html`<${Talk} key=${route} no=${talk.no} />` : name === 'auswendig' ? html`<${DrawPage} />` : name === 'aufbau' ? html`<${Learn} />` : name === 'bausteine' ? html`<${Blocks} />` : name === 'baustein' && a && (isSign(a) || gloss(a)) ? html`<${Block} key=${route} zh=${a} />` : null
  const tab = name === 'einheit' ? 'kurs' : name === 'auswendig' ? 'schreiben' : page ? 'toene' : name
  return html`
      ${tab === 'kurs' ? (u ? html`<${UnitPage} key=${u.no} no=${u.no} />` : html`<${Course} />`) : page ?? (tab === 'toene' ? html`<${Tones} />` : tab === 'schreiben' ? html`<${Write} key=${a} start=${a} />` : tab === 'woerter' ? html`<${Words} />` : tab === 'optionen' ? html`<${Options} />` : html`<${Home} />`)}
      ${offline.update && html`<div class="update" role="status"><span>Neue Version ist da.</span><button type="button" onClick=${() => location.reload()}>Jetzt laden</button></div>`}
      <nav class="tabs">${TABS.map(([id, label, icon]) => html`<a key=${id} href=${`#${id}`} aria-current=${tab === id ? 'page' : undefined}><${Icon} n=${icon} /><span>${label}</span></a>`)}</nav>
    `
}
