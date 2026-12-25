import { html } from '../lib/html.js'
import { useState } from '../vendor/preact-hooks.js'
import { levelOf, LEVELS, UNITS, WORDS } from '../content/course.js'
import { search } from '../lib/exercises.js'
import { Rating, review } from '../lib/srs.js'
import { update, useStore } from '../lib/store.js'
import { go, Icon, Pinyin, Play, Sentence, SpokenHint, Top, Zh } from './bits.js'
import { Brief } from './Signs.js'

const steps = (u) => u.lessons.length + 1
const doneOf = (u, s) => Array.from({ length: steps(u) }, (_, i) => !!s.lessons[`${u.no}-${i + 1}`])
export function nextLesson(s) {
  for (const u of UNITS) {
    const i = doneOf(u, s).indexOf(false)
    if (i >= 0) return { u, no: i + 1 }
  }
  return null
}
const SKIP = 'übersprungen'
/** Markiert offene Lektionen als übersprungen oder nimmt das zurück. */
const skipUnits = (us, on) =>
  update((s) => {
    const lessons = { ...s.lessons }
    for (const u of us)
      for (let i = 1; i <= steps(u); i++) {
        const k = `${u.no}-${i}`
        if (on) lessons[k] ??= SKIP
        else if (lessons[k] === SKIP) delete lessons[k]
      }
    return { lessons }
  })
function SkipButton({ units, label }) {
  const s = useStore()
  const any = units.some((u) => Array.from({ length: steps(u) }, (_, i) => s.lessons[`${u.no}-${i + 1}`]).includes(SKIP))
  if (any) return html`<button type="button" class="plain" onClick=${() => skipUnits(units, false)}>Überspringen rückgängig machen</button>`
  return units.every((u) => doneOf(u, s).every(Boolean))
    ? null
    : html`<button type="button" class="plain" onClick=${() => skipUnits(units, true)}>${label}</button>`
}

export function Course() {
  const s = useStore()
  const [level, setLevel] = useState(nextLesson(s)?.u.level ?? 3)
  const units = UNITS.filter((u) => u.level === level)
  return html`<main><${Top} title="Kurs" />
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <p class="muted">${WORDS.filter((w) => w.hsk && levelOf(w) === level).length} Wörter in ${units.length} Einheiten nach dem neuen Lehrplan. Alles ist frei zugänglich.</p>
      <ol class="units">${units.map((u) => {
        const d = doneOf(u, s),
          n = d.filter(Boolean).length
        return html`<li key=${u.no}><button type="button" class=${n === d.length ? 'complete' : ''} onClick=${() => go(`einheit-${u.no}`)}>
          <span class="no">${n === d.length ? html`<${Icon} n="check" />` : u.no}</span><span><b>${u.title}</b><small>${u.goal}</small><span class="dots" aria-label=${`${n} von ${d.length} Lektionen`}>${d.map((x, i) => html`<i key=${i} class=${x ? 'on' : ''} />`)}</span></span><${Icon} n="right" size=${20} /></button></li>`
      })}</ol>
      <${SkipButton} key=${level} units=${units} label=${`HSK ${level} kann ich schon`} />
    </main>`
}

export function UnitPage({ no }) {
  const s = useStore(),
    u = UNITS[no - 1],
    d = doneOf(u, s)
  const [py, setPy] = useState(s.settings.pinyin === 'immer'),
    [de, setDe] = useState(false)
  return html`<main><${Top} title=${u.title} back="kurs" /><p class="muted">${u.goal}</p>
      <div class="steps">${d.map(
        (x, i) => html`<button type="button" key=${i} class=${x ? 'complete' : ''} onClick=${() => go(`lektion-${no}-${i + 1}`)}>
        <span class="no">${x ? html`<${Icon} n="check" size=${20} />` : i + 1}</span><span><b>${i < u.lessons.length ? `Wörter ${i + 1}` : 'Sätze'}</b><small>${i < u.lessons.length ? html`<${Zh}>${u.lessons[i].map((w) => w.hanzi).join(' · ')}</${Zh}>` : 'Sätze verstehen und selbst bauen'}</small></span><${Icon} n="right" size=${20} /></button>`,
      )}</div>
      <${SkipButton} units=${[u]} label="Diese Einheit kann ich schon" />
      <h2>Grammatik</h2>
      ${u.grammar.map((g) => html`<article key=${g.title} class="note"><h3>${g.title}</h3><p>${g.body}</p></article>`)}
      ${
        u.dialog.length > 0 &&
        html`<h2>Dialog</h2>
        <div class="row wrap"><button type="button" onClick=${() => go(`dialog-${no}`)}>Hören und verstehen</button>${[...new Set(u.dialog.map((l) => l.who))].map((w, i) => html`<button type="button" key=${w} onClick=${() => go(`rolle-${no}-${i}`)}><span><${Zh}>${w}</${Zh}> sprechen</span></button>`)}</div>
        <div class="toggles"><label><input type="checkbox" checked=${py} onChange=${(e) => setPy(e.target.checked)} />Pinyin</label><label><input type="checkbox" checked=${de} onChange=${(e) => setDe(e.target.checked)} />Deutsch</label></div>
        <div class="dialog">${u.dialog.map((l, i) => html`<div key=${i} class=${l.who === u.dialog[0].who ? 'line' : 'line other'}><${Play} line=${l} /><div><small lang="zh-Hans">${l.who}</small><${Sentence} tokens=${l.tokens} pinyin=${py} />${de && html`<p class="muted">${l.de}</p>`}</div></div>`)}</div>
        <p class="muted">Tippe auf ein Wort, um es zu hören und nachzuschlagen. Die Sätze spricht eine Computerstimme, einzelne Wörter fast immer ein Mensch.</p>`
      }
    </main>`
}

export function Words() {
  const { cards } = useStore()
  const [q, setQ] = useState(''),
    [open, setOpen] = useState(null),
    [mine, setMine] = useState(false),
    [level, setLevel] = useState(0)
  const hits = search(
    q,
    WORDS.filter((w) => (!level || levelOf(w) === level) && (!mine || cards[`r:${w.hanzi}`])),
  )
  return html`<main><${Top} title="Wörter" />
      <input id="suche" type="search" value=${q} onInput=${(e) => setQ(e.target.value)} placeholder="Deutsch, Pinyin oder Zeichen" aria-label="Wörter suchen" autoCapitalize="none" autoCorrect="off" />
      <div class="seg" role="group" aria-label="Stufe">${[0, ...LEVELS].map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>${l ? `HSK ${l}` : 'Alle'}</button>`)}</div>
      <div class="toggles"><label><input type="checkbox" checked=${mine} onChange=${(e) => setMine(e.target.checked)} />Nur gelernte</label><span class="muted">${hits.length} Wörter</span></div>
      <ul class="list words">${hits.map((w) => {
        const card = cards[`r:${w.hanzi}`]
        return html`<li key=${w.hanzi} class=${open === w.hanzi ? 'open' : ''}><${Play} word=${w} /><button type="button" class="entry" aria-expanded=${open === w.hanzi} onClick=${() => setOpen(open === w.hanzi ? null : w.hanzi)}><${Zh}>${w.hanzi}</${Zh}><span><${Pinyin} syls=${w.syls} /><small>${w.de}</small></span>${card && html`<${Icon} n="check" size=${18} />`}</button>
          ${
            open === w.hanzi &&
            html`<div class="more"><${SpokenHint} w=${w} /><${Brief} zh=${w.hanzi} />
            <p class="muted">HSK ${levelOf(w)}, Einheit ${w.unit}${card && ` · nächste Wiederholung ${new Date(card.due).toLocaleDateString('de-DE')}`}${!w.hsk && ' · Zusatzwort'}</p>
            <div class="row"><button type="button" onClick=${() => go(`baustein-${encodeURIComponent(w.hanzi)}`)}>Bausteine</button><button type="button" onClick=${() => go(`schreiben-${encodeURIComponent([...w.hanzi][0])}`)}>Schreiben</button>${!card && html`<button type="button" onClick=${() => update((s) => ({ cards: review(review(s.cards, `r:${w.hanzi}`, Rating.Good), `l:${w.hanzi}`, Rating.Good) }))}>Kenne ich schon</button>`}</div></div>`
          }
        </li>`
      })}</ul>
      ${!hits.length && html`<p class="muted center">Kein Treffer in HSK 1 bis 3. Versuch es ohne Tonziffern oder mit einem kürzeren Wort.</p>`}
    </main>`
}
