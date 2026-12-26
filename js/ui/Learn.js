import { html } from '../lib/html.js'
import { useState } from '../vendor/preact-hooks.js'
import { LEVELS } from '../content/course.js'
import { gloss, pieces } from '../lib/blocks.js'
import { count, learnRound, marked, nextSteps, oldRound, oldSteps, ready, signsAt, wordsAt } from '../lib/learn.js'
import { sign } from '../lib/signs.js'
import { dayKey, getState, update, useStore } from '../lib/store.js'
import { levelNow } from './Blocks.js'
import { Run } from './Session.js'
import { Glyph, open, SignPlay } from './Signs.js'
import { go, Icon, Pinyin, Play, Top, Zh } from './bits.js'

const HOW = {
  z: 'Du lernst Zeichen für Zeichen: woraus es besteht und was jedes Teil beiträgt.',
  w: 'Du lernst, wie aus Zeichen Wörter werden. Zuerst kommen Wörter, deren Zeichen du hier schon gelernt hast.',
  zw: 'Erst kommen die Zeichen, gleich danach das Wort daraus: 你, 好, dann 你好.',
}
let last = null // gewählte Stufe beim Zurückkommen behalten

export function Learn() {
  const s = useStore(), mode = s.settings.build
  const [level, setLevel] = useState(() => last ?? levelNow())
  last = level
  const signs = signsAt(level), words = wordsAt(level), done = s.lessons
  const steps = nextSteps(level, mode, done), old = oldSteps(level, mode, done)
  // Ein Haken bleibt immer gesetzt: Wer den letzten entfernt, bekommt den anderen.
  const tick = (k) => (e) => {
    const other = k === 'z' ? 'w' : 'z', on = { [k]: e.target.checked, [other]: mode.includes(other) || !e.target.checked }
    update((y) => ({ settings: { ...y.settings, build: (on.z ? 'z' : '') + (on.w ? 'w' : '') } }))
  }
  const bar = (name, list) => { const n = count(list, done); return html`<li><span>${name}</span><div><i style=${{ width: `${(n / list.length) * 100}%` }} /></div><b>${n} von ${list.length}</b></li>` }
  return html`<main><${Top} title="Aufbau lernen" back="toene" />
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <section class="settings picks">
        <label><span><b>Einzelne Zeichen</b><small><${Zh}>好</${Zh}> = <${Zh}>女</${Zh}> + <${Zh}>子</${Zh}></small></span><input type="checkbox" checked=${mode.includes('z')} onChange=${tick('z')} /></label>
        <label><span><b>Ganze Wörter</b><small><${Zh}>你好</${Zh}> = <${Zh}>你</${Zh}> + <${Zh}>好</${Zh}></small></span><input type="checkbox" checked=${mode.includes('w')} onChange=${tick('w')} /></label>
      </section>
      <p class="muted">${HOW[mode]}</p>
      ${steps.length ? html`<button type="button" class="primary learnnext" onClick=${() => go(`aufbaurunde-${level}-neu`)}><span>${old.length ? 'Weiterlernen' : 'Anfangen'}</span><span class="nextup">${steps.map((x, i) => html`<${Zh} key=${i}>${x.c ?? x.w.hanzi}</${Zh}>`)}</span></button>` : html`<p class="tip"><b>HSK ${level} geschafft.</b> Du hast hier alles gelernt. Wiederhole es ab und zu.</p>`}
      ${old.length > 0 && html`<div class="row"><button type="button" onClick=${() => go(`aufbaurunde-${level}-alt`)}>Gelerntes wiederholen</button></div>`}
      <ul class="bars levels picked">${mode.includes('z') && bar('Zeichen', signs)}${mode.includes('w') && bar('Wörter', words)}</ul>
      ${mode.includes('z') && html`<h2>Zeichen in HSK ${level}</h2><div class="chars">${signs.map(({ c }) => html`<button type="button" key=${c} class=${done[`z:${c}`] ? 'got' : ''} aria-label=${`${c}, ${gloss(c) ?? sign(c).de}${done[`z:${c}`] ? ', gelernt' : ''}`} onClick=${() => open(c)}><${Zh}>${c}</${Zh}></button>`)}</div>`}
      ${mode.includes('w') && html`<h2>Wörter in HSK ${level}</h2><ul class="list words">${words.map(({ w }) => html`<li key=${w.hanzi}><${Play} word=${w} /><button type="button" class="entry" onClick=${() => open(w.hanzi)}><${Zh}>${w.hanzi}</${Zh}><span><b>${w.de}</b><small>${pieces(w).map((p) => p.zh).join(' + ')}</small></span>${done[`w:${w.hanzi}`] && html`<span class="gotmark" role="img" aria-label="gelernt"><${Icon} n="check" size=${20} /></span>`}</button></li>`)}</ul>`}
    </main>`
}

const n = (k, one, many) => `${k} ${k === 1 ? one : many}`
function Turn({ level, what, mode, again }) {
  const old = what === 'alt'
  const [steps] = useState(() => (old ? oldSteps : nextSteps)(level, mode, getState().lessons))
  const save = () => update((s) => ({ lessons: marked(s.lessons, steps, dayKey()) }))
  return html`<${Run} back="aufbau" what="Runde" make=${() => (old ? oldRound : learnRound)(steps, level)} onDone=${save}>${(missed) => {
    const done = getState().lessons, zs = steps.filter((x) => x.c).length, ws = steps.length - zs
    const more = !old && nextSteps(level, mode, done).length > 0
    const built = mode === 'z' ? ready(level, done).length : 0
    const text = [zs && n(zs, 'Zeichen', 'Zeichen'), ws && n(ws, 'Wort', 'Wörter')].filter(Boolean).join(' und ')
    return html`<div class="stage done">
        <div class="seal" aria-hidden="true"><${Zh}>好</${Zh}></div>
        <h2>${text ? `${text} ${old ? 'wiederholt' : 'gelernt'}` : 'Hier ist alles gelernt'}</h2>
        ${built > 0 && html`<p class="muted">${built === 1 ? 'Ein Wort besteht' : `${built} Wörter bestehen`} nur aus Zeichen, die du schon gelernt hast.</p>`}
        <ul class="list">${steps.map(({ c, w }) => {
          const zh = c ?? w.hanzi, syls = c ? (sign(c).syl ? [sign(c).syl] : []) : w.syls
          return html`<li key=${(c ? 'z' : 'w') + zh}>${c ? html`<${SignPlay} c=${c} />` : html`<${Play} word=${w} />`}${c ? html`<${Glyph} c=${c} size=${40} />` : html`<${Zh}>${zh}</${Zh}>`}<span><${Pinyin} syls=${syls} /><small>${c ? gloss(c) ?? sign(c).de : w.de}</small></span>${missed.has(zh) && html`<em>üben</em>`}</li>`
        })}</ul>
      </div>
      <footer class="foot">
        ${more && html`<button type="button" class="primary" onClick=${() => again(mode)}>Weiterlernen</button>`}
        ${built > 0 && html`<button type="button" class=${more ? 'second' : 'primary'} onClick=${() => again('w')}>Ganze Wörter daraus lernen</button>`}
        <button type="button" class=${more || built ? 'plain' : 'primary'} onClick=${() => go('aufbau')}>Fertig für jetzt</button>
      </footer>`
  }}</${Run}>`
}
/** Eine Runde nach der anderen; mode kann nach der Runde auf Wörter wechseln. */
export function LearnRound({ level, what }) {
  const [turn, setTurn] = useState(() => ({ k: 0, mode: getState().settings.build }))
  return html`<${Turn} key=${turn.k} level=${level} what=${what} mode=${turn.mode} again=${(mode) => setTurn({ k: turn.k + 1, mode })} />`
}
