import { html } from '../lib/html.js'
import { useState } from '../vendor/preact-hooks.js'
import { DICT, levelOf, LEVELS, UNITS, WORDS } from '../content/course.js'
import { playKey, quiet } from '../lib/audio.js'
import { explain, FAMILIES, family, gloss, pieces, sounds, syllableOf } from '../lib/blocks.js'
import { isSign, levelOfSign, RADICALS, sign, SOUNDS } from '../lib/signs.js'
import { search } from '../lib/exercises.js'
import { getState, useStore } from '../lib/store.js'
import { Anatomy, Glyph, open, PartGlyph, Story, Tree, Twins, Uses } from './Signs.js'
import { go, Icon, Pinyin, Play, ToneMark, Top, TONE_NAMES, Zh } from './bits.js'

/** Die Teile eines Worts nebeneinander, jeder mit Aussprache und Bedeutung */
export function Pieces({ w, link }) {
  const list = pieces(w)
  if (!list.length) return null
  const inner = (p) => html`<${Zh}>${p.zh}</${Zh}><span class="py">${p.syls.length ? html`<${Pinyin} syls=${p.syls} />` : '-r'}</span><small>${p.de}</small>`
  return html`<div class="pieces">${list.map((p, i) => (link ? html`<button type="button" key=${i} onClick=${() => open(p.zh)}>${inner(p)}</button>` : html`<div key=${i}>${inner(p)}</div>`))}</div>
    <p class="why">${explain(w.hanzi)}</p>`
}

const WordRow = ({ w }) =>
  html`<li><${Play} word=${w} /><button type="button" class="entry" onClick=${() => open(w.hanzi)}><${Zh}>${w.hanzi}</${Zh}><span><${Pinyin} syls=${w.syls} /><small>${w.de}</small></span><em class="lvl">HSK ${levelOf(w)}</em></button></li>`

const levelNow = () => {
  const n = Math.max(0, ...Object.keys(getState().lessons).map((k) => Number(k.split('-')[0]) || 0))
  return UNITS[Math.min(n, UNITS.length) - 1]?.level ?? 1
}

const MODES = [['words', 'Wörter'], ['s', 'Radikale'], ['k', 'Klang'], ['families', 'Familien']]
let last = 'words' // beim Zurückgehen dieselbe Ansicht zeigen

export function Blocks({ start }) {
  useStore()
  const [mode, setMode] = useState(start ?? last),
    [level, setLevel] = useState(levelNow),
    [q, setQ] = useState('')
  last = mode
  const words = search(q, WORDS.filter((w) => (q || levelOf(w) === level) && [...w.hanzi].length > 1))
  const signs = (mode === 'k' ? SOUNDS : RADICALS).filter((x) => x.in.some((u) => levelOfSign(u.c) === level))
  const chars = mode === 's' || mode === 'k'
  return html`<main><${Top} title="Wortbausteine" back="toene" />
      <div class="seg tight" role="group" aria-label="Ansicht">${MODES.map(([m, t]) => html`<button type="button" key=${m} aria-pressed=${mode === m} onClick=${() => setMode(m)}>${t}</button>`)}</div>
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <button type="button" class="primary" onClick=${() => go(`${chars ? 'zeichenrunde' : 'bausteinrunde'}-${level}`)}>${chars ? 'Radikale und Klang' : 'Wörter'} üben: 10 Fragen</button>
      ${
        mode === 'words'
          ? html`<input type="search" class="find" value=${q} onInput=${(e) => setQ(e.target.value)} placeholder="Wort in allen Stufen suchen" aria-label="Wort suchen" autoCapitalize="none" autoCorrect="off" />
        <p class="muted">${words.length} zusammengesetzte Wörter. Tippe auf eins: Du siehst seine Zeichen und deren Teile.</p>
        <ul class="list words">${words.map((w) => html`<li key=${w.hanzi}><${Play} word=${w} /><button type="button" class="entry" onClick=${() => open(w.hanzi)}><${Zh}>${w.hanzi}</${Zh}><span><b>${w.de}</b><small>${pieces(w).map((p) => p.zh).join(' + ')}</small></span><${Icon} n="right" size=${18} /></button></li>`)}</ul>
        ${!words.length && html`<p class="muted center">Kein Treffer. Versuch ein kürzeres Wort.</p>`}`
          : chars
            ? html`<p class="muted lead">${mode === 's' ? 'Diese Teile verraten, worum es geht. Steht links 氵, hat das Zeichen meist mit Wasser zu tun.' : 'Diese Teile verraten nur, wie ein Zeichen klingt. 青 (qīng) steckt in 请, 清, 情 und 晴: Alle heißen qing.'}</p>
        <ul class="list words signlist">${signs.map((x) => html`<li key=${x.c}><button type="button" class="entry" onClick=${() => open(x.c)}><${PartGlyph} c=${x.c} role=${mode} size=${38} /><span><b>${sign(x.c).syl && mode === 'k' ? html`<${Pinyin} syls=${[sign(x.c).syl]} />` : sign(x.c).de}</b><span class="mini">${x.in.slice(0, 6).map((u) => html`<${Glyph} key=${u.c} c=${u.c} only=${u.i} size=${28} />`)}</span></span><em class="lvl">${x.in.length}</em></button></li>`)}</ul>`
            : html`<p class="muted lead">Zeichen, aus denen mehrere Wörter gebaut sind. Wer 电 (Strom) kennt, versteht 电视, 电脑 und 电话.</p>
        <ul class="list words">${FAMILIES.filter((f) => f.words.some((w) => levelOf(w) === level)).map((f) => html`<li key=${f.zh}><button type="button" class="entry" onClick=${() => open(f.zh)}><${Zh}>${f.zh}</${Zh}><span><b>${gloss(f.zh)}</b><small>${f.words.slice(0, 5).map((w) => w.hanzi).join(' · ')}${f.words.length > 5 ? ' …' : ''}</small></span><em class="lvl">${f.words.length}</em></button></li>`)}</ul>`
      }
    </main>`
}

/** Steht jedes Wort aus b schon in a? Dann nicht zweimal zeigen. */
const says = (a, b) => b.split(/[;,] */).every((x) => a.split(/[;,] */).includes(x))

/** Seite zu einem Wort, Wortteil, Zeichen oder Bauteil */
export function Block({ zh }) {
  useStore()
  const w = DICT.get(zh),
    fam = family(zh),
    x = [...zh].length === 1 ? sign(zh) : null,
    part = x && !x.course,
    ways = part ? (x.syl ? [[x.syl]] : []) : sounds(zh),
    de = part ? x.de : x ? gloss(zh) : (w?.de ?? gloss(zh)),
    voice = !part && x && syllableOf(zh)
  // Jedes Zeichen des Worts einmal, mit der Aussprache aus diesem Wort
  const chars = x ? [] : [...new Set(zh)].filter(isSign)
  const sylOf = (c) => { const i = [...zh].indexOf(c); return w && [...zh].length === w.syls.length ? w.syls[i] : undefined }
  return html`<main><${Top} title=${part ? 'Bauteil' : x ? 'Zeichen' : 'Wort'} back=${() => (history.length > 1 ? history.back() : go('bausteine'))} />
      <div class="card intro">
        ${x ? html`<div class="bigsign">${part ? html`<${PartGlyph} c=${zh} size=${120} />` : html`<${Glyph} c=${zh} size=${150} />`}</div>` : html`<p class="hanzi"><${Zh}>${zh}</${Zh}></p>`}
        ${ways.map((s, i) => html`<p key=${i} class="pinyin"><${Pinyin} syls=${s} /></p>`)}
        <p class="de">${de}</p>
        ${x && !part && !says(de, x.de) && html`<p class="muted">Als Bauteil: ${x.de}</p>`}
        ${x?.form && html`<p class="muted">${x.form}</p>`}
        ${x && w && !says(de, w.de) && html`<p class="muted">Allein als Wort: ${w.de}</p>`}
        ${w ? html`<${Play} word=${w} big />` : voice && html`<button type="button" class="play big" aria-label="Anhören" onClick=${() => quiet(playKey('syllables', voice))}><${Icon} n="play" size=${34} /></button>`}
        ${x && !part && ways[0] && html`<p class="toneline">${ways.map((s, i) => html`<span key=${i}><${ToneMark} tone=${s[0].tone} size=${26} /> Ton ${s[0].tone}, ${TONE_NAMES[s[0].tone]}</span>`)}</p>`}
        ${w && !w.name && !w.talk && html`<p class="muted">HSK ${levelOf(w)}, Einheit ${w.unit}</p>`}
      </div>
      ${x && html`<${Twins} c=${zh} />`}
      ${w && !x && explain(zh) && html`<h2>So ist das Wort gebaut</h2><${Pieces} w=${w} link />`}
      ${chars.length > 0 && html`<h2>Zeichen für Zeichen</h2>${chars.map((c) => html`<${Anatomy} key=${c} c=${c} syl=${sylOf(c)} />`)}`}
      ${x && (x.parts.length > 0 || x.text) && html`<h2>${part ? 'Was es bedeutet' : x.parts.length ? 'So ist das Zeichen gebaut' : 'Woher das Zeichen kommt'}</h2>${x.parts.length > 0 && html`<${Tree} c=${zh} />`}<${Story} text=${x.text} />`}
      ${x && html`<${Uses} c=${zh} />`}
      ${fam.length > 0 && html`<h2>${fam.length} ${fam.length === 1 ? 'Wort' : 'Wörter'} mit <${Zh}>${zh}</${Zh}></h2><ul class="list words">${fam.map((y) => html`<${WordRow} key=${y.hanzi} w=${y} />`)}</ul>`}
      ${x && !part && html`<div class="row"><button type="button" onClick=${() => go(`schreiben-${encodeURIComponent(zh)}`)}>Schreiben üben</button></div>`}
    </main>`
}
