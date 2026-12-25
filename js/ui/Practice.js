import { html } from '../lib/html.js'
import { useEffect, useLayoutEffect, useRef, useState } from '../vendor/preact-hooks.js'
import { LEVELS, UNITS } from '../content/course.js'
import { stop } from '../lib/audio.js'
import { SKILLS, skillOf } from '../lib/exercises.js'
import { dayKey, getState, update, useStore } from '../lib/store.js'
import { go, Icon, Top, Zh } from './bits.js'
import { Progress, View } from './Session.js'

/** Höchste begonnene Einheit; ohne Lernstand die ersten drei. */
export const reached = (s) =>
  Math.max(
    3,
    ...Object.keys(s.lessons)
      .map((k) => Number(k.split('-')[0]) || 0)
      .filter((n) => n <= UNITS.length),
  )
const testKey = (l) => `t-${l}`
export const dialogKey = (no) => `d-${no}`
export const talkKey = (no) => `g-${no}`

/** Eine Runde Übungen mit Auswertung je Fertigkeit. Übersprungenes zählt nicht. */
export function Round({ make, back, title, onDone, next }) {
  const [list, setList] = useState(make),
    [pos, setPos] = useState(0)
  const [log, setLog] = useState([])
  const told = useRef(false)
  useEffect(() => stop, [])
  const over = pos >= list.length
  const ok = log.filter((x) => x.ok).length
  useLayoutEffect(() => {
    if (over && !told.current && log.length) {
      told.current = true
      onDone?.(ok, log.length)
    }
  }, [over])
  if (over) {
    const by = SKILLS.map((k) => [
      k,
      { ok: log.filter((x) => x.skill === k && x.ok).length, n: log.filter((x) => x.skill === k).length },
    ]).filter(([, v]) => v.n)
    const missed = log
      .filter((x) => !x.ok)
      .flatMap(({ ex }) =>
        ex.t === 'dialog' ? [] : 's' in ex ? [{ zh: ex.s.tokens.join(''), de: ex.s.de }] : [{ zh: ex.w.hanzi, de: ex.w.de }],
      )
    return html`<div class="session"><div class="stage done">
        <div class="seal" aria-hidden="true"><${Zh}>${ok >= log.length * 0.8 ? '好' : '再'}</${Zh}></div>
        <h2>${log.length ? `${ok} von ${log.length} richtig` : 'Nichts gewertet'}</h2>
        <p class="muted">${title}</p>
        ${by.length > 1 && html`<ul class="bars levels result">${by.map(([k, v]) => html`<li key=${k}><span>${k}</span><div><i style=${{ width: `${(v.ok / v.n) * 100}%` }} /></div><b>${v.ok} von ${v.n}</b></li>`)}</ul>`}
        ${missed.length > 0 && html`<h3>Das lohnt sich noch einmal</h3><ul class="list">${missed.map((m, i) => html`<li key=${i}><span><${Zh}>${m.zh}</${Zh}><small>${m.de}</small></span></li>`)}</ul>`}
      </div><footer class="foot">
        ${next && html`<button type="button" class="primary" onClick=${() => go(next.to)}>${next.label}</button>`}
        <button type="button" class=${next ? 'plain' : 'primary'} onClick=${() => {
          told.current = false
          setLog([])
          setPos(0)
          setList(make())
        }}>Noch einmal</button>
        <button type="button" class="plain" onClick=${() => go(back)}>Fertig</button></footer></div>`
  }
  const ex = list[pos]
  return html`<div class="session"><${Progress} value=${pos} max=${list.length} onClose=${() => go(back)} />
      <${View} key=${pos} ex=${ex} done=${(r) => {
        if (r !== null) setLog([...log, { skill: skillOf(ex), ok: r, ex }])
        setPos(pos + 1)
      }} />
    </div>`
}

const mark = (key, value) => update((s) => ({ lessons: { ...s.lessons, [key]: value } }))
export const doneDialog = (u) => () => mark(dialogKey(u.no), dayKey())
export const doneTalk = (t) => () => mark(talkKey(t.no), dayKey())
export const doneTest = (l) => (ok, n) => {
  const old = Number(getState().lessons[testKey(l)]?.split(' ')[1] ?? 0)
  mark(testKey(l), `${dayKey()} ${Math.max(old, Math.round((ok / n) * 100))}`)
}

export function Dialogs() {
  const s = useStore(),
    top = reached(s)
  const [level, setLevel] = useState(UNITS[top - 1].level)
  return html`<main><${Top} title="Dialoge" back="toene" /><p class="muted">Erst nur hören, dann Fragen beantworten. Danach kannst du eine Rolle selbst sprechen.</p>
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <ol class="units">${UNITS.filter((u) => u.level === level).map((u) => {
        const d = !!s.lessons[dialogKey(u.no)]
        return html`<li key=${u.no}><button type="button" class=${d ? 'complete' : ''} onClick=${() => go(`dialog-${u.no}`)}><span class="no">${d ? html`<${Icon} n="check" />` : u.no}</span><span><b>${u.title}</b><small>${u.dialog.length} Sätze${u.no > top ? ', noch nicht gelernt' : ''}</small></span><${Icon} n="right" size=${20} /></button></li>`
      })}</ol>
    </main>`
}

export function Tests() {
  const { lessons } = useStore()
  return html`<section><h2>Stufentest</h2><p class="muted">24 Aufgaben: Wörter, Hören, Satzbau und Sprechen.</p>
      <div class="steps">${LEVELS.map((l) => {
        const best = lessons[testKey(l)]?.split(' ')[1]
        return html`<button type="button" key=${l} class=${Number(best) >= 80 ? 'complete' : ''} onClick=${() => go(`test-${l}`)}><span class="no">${l}</span><span><b>HSK ${l}</b><small>${best ? `Bestes Ergebnis: ${best} %` : 'Noch nicht gemacht'}</small></span><${Icon} n="right" size=${20} /></button>`
      })}</div>
    </section>`
}
