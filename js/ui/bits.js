import { html } from '../lib/html.js'
import { useState } from '../vendor/preact-hooks.js'
import { bare, DICT } from '../content/course.js'
import { playSentence, playWord, quiet } from '../lib/audio.js'
import { mark, spoken } from '../lib/pinyin.js'
import { useStore } from '../lib/store.js'

export const go = (hash) => {
  location.hash = hash
}
export const TONE_NAMES = { 1: 'hoch', 2: 'steigend', 3: 'tief', 4: 'fallend', 5: 'neutral' }

/** Tonverlauf als Linie: unterscheidet Töne auch ohne Farbe. */
const PATHS = {
  1: 'M4 6H28',
  2: 'M4 20C13 18 22 13 28 4',
  3: 'M4 13C10 23 17 24 20 21S26 13 28 11',
  4: 'M4 4C11 6 21 14 28 22',
  5: 'M15 14h2',
}
export const ToneMark = ({ tone, size = 32 }) =>
  html`<svg class=${`t${tone}`} width=${size} height=${size * 0.8125} viewBox="0 0 32 26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d=${PATHS[tone]} /></svg>`

export function Pinyin({ syls }) {
  const { colors } = useStore().settings
  return html`<span lang="zh-Latn">${syls.map((s, i) => html`<span key=${i} class=${colors ? `t${s.tone}` : undefined}>${mark(s)}</span>`)}</span>`
}
export const Zh = ({ children }) => html`<span lang="zh-Hans" class="zh">${children}</span>`

const ICONS = {
  play: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 13l5 5L20 7',
  gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  course: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11',
  tone: 'M3 15c3 4 5 3 7-1s4-9 6-9M16 5c2 5 3 9 5 13',
  write: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',
  words: 'M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM15.5 15.5L21 21',
  ear: 'M7 9a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 2M10 10a2 2 0 014 0c0 1.500-1.500 2-2 3',
  talk: 'M4 5h11v8H9l-3 3v-3H4zM18 9h2v8h-2v3l-3-3h-4',
  mic: 'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4',
  stop: 'M7 7h10v10H7z',
  right: 'M9 5l7 7-7 7',
}
export const Icon = ({ n, size = 24 }) =>
  html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${ICONS[n]} /></svg>`

export function Play({ word, line, big }) {
  return html`<button type="button" class=${big ? 'play big' : 'play'} aria-label="Anhören" onClick=${(e) => {
    e.stopPropagation()
    quiet(word ? playWord(word) : playSentence(line))
  }}>
      <${Icon} n="play" size=${big ? 34 : 22} />
    </button>`
}

/** Satz mit antippbaren Wörtern. */
export function Sentence({ tokens, pinyin }) {
  const [open, setOpen] = useState(null)
  const w = open === null ? undefined : DICT.get(bare(tokens[open]))
  return html`<div class="sentence">
      <p class="zh" lang="zh-Hans">
        ${tokens.map((t, i) => {
          const d = DICT.get(bare(t))
          if (!d) return html`<span key=${i}>${t}</span>`
          return html`<button type="button" key=${i} aria-expanded=${open === i} onClick=${() => {
            setOpen(open === i ? null : i)
            quiet(playWord(d))
          }}>
              ${pinyin && html`<small><${Pinyin} syls=${d.syls} /></small>`}${t}
            </button>`
        })}
      </p>
      ${w && html`<p class="gloss" role="status"><${Zh}>${w.hanzi}</${Zh}> <${Pinyin} syls=${w.syls} /> – ${w.de}</p>`}
    </div>`
}

export function SpokenHint({ w }) {
  const s = spoken(w.syls, w.hanzi)
  return s.every((x, i) => x.tone === w.syls[i].tone) ? null : html`<p class="muted">Gesprochen: <${Pinyin} syls=${s} /></p>`
}

export const Top = ({ title, back, children }) =>
  html`<header class="top">
    ${back && html`<button type="button" class="icon" aria-label="Zurück" onClick=${() => (typeof back === 'function' ? back() : go(back))}><${Icon} n="back" /></button>`}
    <h1>${title}</h1>${children}
  </header>`
