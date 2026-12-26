import { html } from '../lib/html.js'
import { hostOf, isRare, likeness, ROLES, sign, twins, usesOf } from '../lib/signs.js'
import { useStrokes } from '../lib/strokes.js'
import shapes from '../content/shapes.js'
import { DICT } from '../content/course.js'
import { playKey, playWord, quiet } from '../lib/audio.js'
import { syllableOf } from '../lib/blocks.js'
import { go, Icon, Pinyin, Zh } from './bits.js'

export const open = (zh) => go(`baustein-${encodeURIComponent(zh)}`)

/** Ein Zeichen vorlesen: als Kurswort, sonst mit der Silbenaufnahme. null, wenn es keine gibt */
export const hearSign = (c) => {
  const w = DICT.get(c), key = w ? null : syllableOf(c)
  return w ? () => playWord(w) : key ? () => playKey('syllables', key) : null
}
export const SignPlay = ({ c, big }) => {
  const f = hearSign(c)
  return f && html`<button type="button" class=${big ? 'play big' : 'play'} aria-label="Anhören" onClick=${() => quiet(f())}><${Icon} n="play" size=${big ? 34 : 22} /></button>`
}

/** Umriss einiger Striche, damit sich ein Bauteil aus dem Zeichen ausschneiden lässt */
function box(paths) {
  const n = paths.flatMap((d) => d.match(/-?\d+(\.\d+)?/g).map(Number))
  const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2)
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y
  const s = Math.max(w, h) + 60
  return `${x + w / 2 - s / 2} ${900 - y - h / 2 - s / 2} ${s} ${s}`
}
/** Zeichen aus seinen Strichen, jeder in der Farbe seiner Rolle. only: nur dieses Teil hervorheben. */
export function Glyph({ c, size = 44, only, plain }) {
  const d = useStrokes()?.[c]
  if (!d) return html`<span class="glyph" style=${{ fontSize: `${size * 0.9}px`, width: `${size}px`, height: `${size}px` }}><${Zh}>${c}</${Zh}></span>`
  const parts = sign(c).parts, map = shapes[c]
  const role = (i) => (plain || !map ? 'x' : only !== undefined && only !== Number(map[i]) ? 'dim' : parts[map[i]].role)
  return html`<svg class="glyph" width=${size} height=${size} viewBox="0 0 1024 1024" role="img" aria-label=${c}><g transform="translate(0 900) scale(1 -1)">${d.strokes.map((p, i) => html`<path key=${i} class=${`g-${role(i)}`} d=${p} />`)}</g></svg>`
}
/** Bauteil: als Schriftzeichen oder, wenn Schriften es nicht kennen, aus einem Zeichen geschnitten */
export function PartGlyph({ c, host, i, role = 'x', size = 34 }) {
  const all = useStrokes(), from = host ? { c: host, i } : hostOf(c)
  if (!isRare(c)) return html`<span class=${`part-${role}`} style=${{ fontSize: `${size}px`, lineHeight: 1.15 }}><${Zh}>${c}</${Zh}></span>`
  if (!all || !from) return html`<span style=${{ display: 'inline-block', width: `${size}px`, height: `${size}px` }} />`
  const paths = all[from.c].strokes.filter((_, s) => Number(shapes[from.c][s]) === from.i)
  return html`<svg class="glyph" width=${size} height=${size} viewBox=${box(paths)} role="img" aria-label=${sign(c).de}><g transform="translate(0 900) scale(1 -1)">${paths.map((p, k) => html`<path key=${k} class=${`g-${role}`} d=${p} />`)}</g></svg>`
}
export const Role = ({ r }) => html`<em class=${`role r-${r}`}>${ROLES[r]}</em>`
export const Story = ({ text }) => (text ? html`<p class="why">${text.startsWith('*') ? `Merkhilfe: ${text.slice(1)}` : text.replace('*', 'Merkhilfe: ')}</p>` : null)

/** Teile eines Zeichens untereinander, darunter eingerückt deren eigene Teile */
export function Tree({ c, link = true, deep = 0, above }) {
  const own = sign(c)
  const path = [...(above ?? []), c]
  return html`<ul class=${deep ? 'tree sub' : 'tree'}>${own.parts.map((p, i) => {
    const x = sign(p.c), strong = p.role === 'b'
    const inner = html`<${PartGlyph} c=${p.c} host=${own.course ? c : undefined} i=${i} role=${p.role} size=${deep ? 26 : 36} />
      <span class="what">${
        p.role === 'f'
          ? null
          : p.role === 'k'
            ? html`<b><${Pinyin} syls=${[x.syl]} /></b><small>${!deep && own.syl ? likeness(x.syl, own.syl) : 'klingt an'}. Allein: ${x.de}</small>`
            : html`<b>${x.de}</b>${x.syl && html` <span class="py"><${Pinyin} syls=${[x.syl]} /></span>`}${!deep && x.form && html`<small>${x.form}</small>`}${!deep && strong && own.syl && html`<small>Klang: ${likeness(x.syl, own.syl)}</small>`}`
      }</span>
      <${Role} r=${p.role} />`
    return html`<li key=${i}>${link ? html`<button type="button" onClick=${() => open(p.c)}>${inner}</button>` : html`<div>${inner}</div>`}
      ${x.parts.some((q) => q.role !== 'f') && p.role !== 'f' && deep < 2 && !path.includes(p.c) && html`<${Tree} c=${p.c} link=${link} deep=${deep + 1} above=${path} />`}</li>`
  })}</ul>`
}

/** Ein Zeichen groß, daneben Aussprache und Bedeutung, darunter der Baum */
export function Anatomy({ c, syl }) {
  const x = sign(c)
  return html`<section class="card ana"><button type="button" class="anahead" onClick=${() => open(c)}><${Glyph} c=${c} size=${92} /><span>${(syl ?? x.syl) && html`<span class="pinyin"><${Pinyin} syls=${[syl ?? x.syl]} /></span>`}<b>${x.de}</b></span></button>
      ${x.parts.length > 0 && html`<${Tree} c=${c} />`}<${Story} text=${x.text} /></section>`
}

/** Kurzfassung für Lernkarten und die Wörterliste */
export function Brief({ zh }) {
  const list = [...new Set(zh)].filter((c) => sign(c))
  return html`<dl class="parts">${list.map((c) => {
    const x = sign(c)
    return html`<div key=${c}><dt><${Glyph} c=${c} size=${46} /></dt><dd>${x.parts.map((p, i) => html`<span key=${i} class=${`r-${p.role}`}><${PartGlyph} c=${p.c} host=${c} i=${i} role=${p.role} size=${20} /> ${p.role === 'f' ? 'Form' : p.role === 'k' ? html`Klang <${Pinyin} syls=${[sign(p.c).syl]} />` : sign(p.c).de}</span>`)}${(!x.parts.length || list.length === 1) && html`<${Story} text=${x.text} />`}</dd></div>`
  })}</dl>`
}

const Kin = ({ title, list, note }) =>
  list.length > 0 &&
  html`<h2>${title}</h2>${note && html`<p class="muted">${note}</p>`}<ul class="signs">${list.map((u) => {
    const x = sign(u.c)
    return html`<li key=${u.c}><button type="button" onClick=${() => open(u.c)}><${Glyph} c=${u.c} only=${u.i} size=${52} />${x.syl && html`<span class="py"><${Pinyin} syls=${[x.syl]} /></span>`}<small>${x.de.split(/[;,(]/)[0].trim()}</small></button></li>`
  })}</ul>`

/** Wo dieses Teil vorkommt, getrennt nach dem, was es dort tut */
export function Uses({ c }) {
  const s = usesOf(c, 's'), k = usesOf(c, 'k'), f = usesOf(c, 'f'), syl = sign(c).syl
  const n = (l) => `${l.length} Zeichen`
  return html`<${Kin} title=${`Gibt die Bedeutung: ${n(s)}`} list=${s} note=${s.length > 1 && `Diese Zeichen haben mit „${sign(c).de}“ zu tun, manchmal um eine Ecke.`} />
    <${Kin} title=${`Gibt den Klang: ${n(k)}`} list=${k} note=${syl && html`Hier zählt nur die Aussprache <${Pinyin} syls=${[syl]} />, nicht die Bedeutung.`} />
    <${Kin} title=${`Nur Form: ${n(f)}`} list=${f} note="Hier hilft das Teil weder bei der Bedeutung noch beim Klang." />`
}
export const Twins = ({ c }) => {
  const t = twins(c)
  return t.length > 0 && html`<div class="row twins">${t.map((x) => html`<button type="button" key=${x} onClick=${() => open(x)}><${PartGlyph} c=${x} size=${26} /> <span>${sign(c).form ? 'Vollform' : 'als Bauteil'}</span></button>`)}</div>`
}
