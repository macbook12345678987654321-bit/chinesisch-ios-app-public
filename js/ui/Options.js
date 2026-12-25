import { html } from '../lib/html.js'
import { useOffline } from '../lib/offline.js'
import { dayKey, decode, getState, replaceState, reset, update, useStore } from '../lib/store.js'
import { useState } from '../vendor/preact-hooks.js'
import { Top } from './bits.js'

const count = (s) => Object.keys(s.cards).filter((k) => k.startsWith('r:')).length
const words = (n) => (n === 1 ? '1 gelerntes Wort' : `${n} gelernte Wörter`)

/** Teilt die Sicherung (iPhone: „In Dateien sichern“) oder lädt sie als Datei herunter. */
async function exportFile() {
  const backup = dayKey(), name = `tonfall-${backup}.json`
  const file = new File([JSON.stringify({ ...getState(), backup }, null, 1)], name, { type: 'application/json' })
  if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] })
  else {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 60000)
  }
  update(() => ({ backup }))
}

function OfflineInfo() {
  const o = useOffline()
  if (o.off) return html`<p class="muted">Hier läuft Tonfall nur mit Internet. Öffne die App in Safari und lege sie auf den Home-Bildschirm.</p>`
  if (o.have === o.all) return html`<p class="muted">Alles geladen. Tonfall läuft auch ohne Internet.</p>`
  return html`<p class="muted" role="status">${o.failed ? 'Laden unterbrochen. Es geht weiter, sobald du wieder online bist.' : 'Aufnahmen werden geladen.'} ${o.have} von ${o.all} Paketen sind da.</p>`
}

export function Options() {
  const s = useStore()
  const [msg, setMsg] = useState(''), [sure, setSure] = useState(false), [found, setFound] = useState(null)
  const accept = (d) => { replaceState(d); setFound(null); setMsg(`Sicherung geladen: ${words(count(d))}.`) }
  const open = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setMsg(''); setFound(null)
    try {
      const d = decode(await f.text())
      if (Object.keys(getState().cards).length) setFound(d)
      else accept(d)
    } catch (x) { setMsg(x.message) }
  }
  const save = () => exportFile().then(() => setMsg('Gesichert.'), (e) => { if (e.name !== 'AbortError') setMsg('Sichern hat nicht geklappt.') })
  const setting = (x) => update((y) => ({ settings: { ...y.settings, ...x } }))
  return html`<main><${Top} title="Einstellungen" back="heute" />
    <section class="settings">
      <label><span>Farben für Töne</span><input type="checkbox" checked=${s.settings.colors} onChange=${(e) => setting({ colors: e.target.checked })} /></label>
      <label><span>Pinyin in Dialogen gleich zeigen</span><input type="checkbox" checked=${s.settings.pinyin === 'immer'} onChange=${(e) => setting({ pinyin: e.target.checked ? 'immer' : 'tippen' })} /></label>
    </section>
    <h2>Sicherung</h2>
    <p class="muted">Dein Lernstand liegt nur auf diesem Gerät. Löschst du die App vom Home-Bildschirm, ist er weg. Sichere ihn deshalb ab und zu als Datei.${s.backup && ` Zuletzt gesichert: ${s.backup.split('-').reverse().map(Number).join('.')}.`}</p>
    <div class="row"><button type="button" onClick=${save}>Sichern</button><label class="button">Datei laden<input id="datei" type="file" accept=".json,application/json" onChange=${open} /></label></div>
    ${found && html`<div class="tip" role="alertdialog" aria-label="Sicherung laden"><b>Lernstand ersetzen?</b> In der Datei: ${words(count(found))}. Auf diesem Gerät: ${words(count(s))}. Der Stand auf diesem Gerät geht dabei verloren.
      <div class="row"><button type="button" onClick=${() => accept(found)}>Ersetzen</button><button type="button" onClick=${() => setFound(null)}>Abbrechen</button></div></div>`}
    ${msg && html`<p class="tip" role="status">${msg}</p>`}
    <h2>Offline</h2>
    <${OfflineInfo} />
    <h2>Von vorn beginnen</h2>
    ${sure
      ? html`<div class="row"><button type="button" class="danger" onClick=${() => { reset(); setSure(false); setMsg('Lernstand gelöscht.') }}>Endgültig löschen</button><button type="button" onClick=${() => setSure(false)}>Behalten</button></div>`
      : html`<div class="row"><button type="button" onClick=${() => setSure(true)}>Lernstand löschen</button></div>`}
    <h2>Quellen</h2>
    <p class="muted small">Kurssätze, Dialoge und Gespräche: Computerstimme Kokoro-82M-v1.1-zh (Apache License 2.0). Echte Satzaufnahmen: AISHELL-3, Beijing Shell Shell Technology (Apache License 2.0), gekürzt und in der Lautstärke angeglichen. Wortaufnahmen: Audio-CMN (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Strichdaten: Make Me a Hanzi und Hanzi Writer, abgeleitet von Arphic-Schriften (Arphic Public License). Zeichenaufbau: Make Me a Hanzi (LGPL). Wortliste: HSK-Lehrplan 2025 nach complete-hsk-vocabulary (MIT). Planung: FSRS (ts-fsrs, MIT). Oberfläche: Preact (MIT) und htm (Apache 2.0). Übersetzungen, Sätze und Erklärungen wurden für diese App mit KI geschrieben und nicht von Muttersprachlern geprüft.</p>
  </main>`
}
