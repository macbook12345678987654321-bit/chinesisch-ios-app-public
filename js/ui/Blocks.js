import { html } from '../lib/html.js'
import { useState } from '../vendor/preact-hooks.js'
import { DICT, levelOf, LEVELS, UNITS, WORDS } from '../content/course.js'
import { playKey, quiet } from '../lib/audio.js'
import { explain, FAMILIES, family, gloss, pieces, sounds, strokesOf, syllableOf } from '../lib/blocks.js'
import { search } from '../lib/exercises.js'
import { getState, useStore } from '../lib/store.js'
import { go, Icon, Pinyin, Play, ToneMark, Top, TONE_NAMES, Zh } from './bits.js'

const open = (zh) => go(`baustein-${encodeURIComponent(zh)}`)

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

export function Blocks() {
  useStore()
  const [mode, setMode] = useState('words'),
    [level, setLevel] = useState(levelNow),
    [q, setQ] = useState('')
  const words = search(q, WORDS.filter((w) => (q || levelOf(w) === level) && [...w.hanzi].length > 1))
  return html`<main><${Top} title="Wortbausteine" back="toene" />
      <p class="muted">Chinesische Wörter sind aus Teilen gebaut, die überall wiederkehren. Wer 电 (Strom) kennt, versteht 电视, 电脑 und 电话.</p>
      <div class="seg" role="group" aria-label="Ansicht"><button type="button" aria-pressed=${mode === 'words'} onClick=${() => setMode('words')}>Wörter</button><button type="button" aria-pressed=${mode === 'families'} onClick=${() => setMode('families')}>Wortfamilien</button></div>
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <button type="button" class="primary" onClick=${() => go(`bausteinrunde-${level}`)}>HSK ${level} üben: 10 Fragen</button>
      ${
        mode === 'words'
          ? html`<input type="search" class="find" value=${q} onInput=${(e) => setQ(e.target.value)} placeholder="Wort in allen Stufen suchen" aria-label="Wort suchen" autoCapitalize="none" autoCorrect="off" />
        <p class="muted">${words.length} zusammengesetzte Wörter</p>
        <ul class="list words">${words.map((w) => html`<li key=${w.hanzi}><${Play} word=${w} /><button type="button" class="entry" onClick=${() => open(w.hanzi)}><${Zh}>${w.hanzi}</${Zh}><span><b>${w.de}</b><small>${pieces(w).map((p) => p.zh).join(' + ')}</small></span><${Icon} n="right" size=${18} /></button></li>`)}</ul>
        ${!words.length && html`<p class="muted center">Kein Treffer. Versuch ein kürzeres Wort.</p>`}`
          : html`<p class="muted">Zeichen, aus denen mehrere Wörter gebaut sind. Die häufigsten stehen oben.</p>
        <ul class="list words">${FAMILIES.filter((f) => f.words.some((w) => levelOf(w) === level)).map((f) => html`<li key=${f.zh}><button type="button" class="entry" onClick=${() => open(f.zh)}><${Zh}>${f.zh}</${Zh}><span><b>${gloss(f.zh)}</b><small>${f.words.slice(0, 5).map((w) => w.hanzi).join(' · ')}${f.words.length > 5 ? ' …' : ''}</small></span><em class="lvl">${f.words.length}</em></button></li>`)}</ul>`
      }
    </main>`
}

/** Seite zu einem Wort, Wortteil oder Zeichen */
export function Block({ zh }) {
  useStore()
  const w = DICT.get(zh),
    ways = sounds(zh),
    fam = family(zh),
    single = [...zh].length === 1,
    inside = strokesOf(zh)
  const sense = inside.find((p) => p.role === 'sinn'),
    sound = inside.find((p) => p.role === 'laut')
  return html`<main><${Top} title="Baustein" back=${() => (history.length > 1 ? history.back() : go('bausteine'))} />
      <div class="card intro">
        <p class="hanzi"><${Zh}>${zh}</${Zh}></p>
        ${ways.map((s, i) => html`<p key=${i} class="pinyin"><${Pinyin} syls=${s} /></p>`)}
        <p class="de">${single ? gloss(zh) : (w?.de ?? gloss(zh))}</p>
        ${single && w && w.de !== gloss(zh) && html`<p class="muted">Allein als Wort: ${w.de}</p>`}
        ${w ? html`<${Play} word=${w} big />` : single && syllableOf(zh) && html`<button type="button" class="play big" aria-label="Anhören" onClick=${() => quiet(playKey('syllables', syllableOf(zh)))}><${Icon} n="play" size=${34} /></button>`}
        ${single && ways[0] && html`<p class="toneline">${ways.map((s, i) => html`<span key=${i}><${ToneMark} tone=${s[0].tone} size=${26} /> Ton ${s[0].tone}, ${TONE_NAMES[s[0].tone]}</span>`)}</p>`}
        ${w && !w.name && !w.talk && html`<p class="muted">HSK ${levelOf(w)}, Einheit ${w.unit}</p>`}
      </div>
      ${w && !single && explain(zh) && html`<h2>So ist das Wort gebaut</h2><${Pieces} w=${w} link />`}
      ${
        single &&
        html`<h2>So ist das Zeichen gebaut</h2>
        ${
          inside.length
            ? html`<div class="pieces">${inside.map((p, i) => {
                const body = html`<${Zh}>${p.c}</${Zh}><span class="py">${p.py ?? (sounds(p.c)[0] ? html`<${Pinyin} syls=${sounds(p.c)[0]} />` : ' ')}</span><small>${p.role === 'laut' ? 'Lautteil' : ''}${p.role === 'laut' && p.de ? ': ' : ''}${p.de ?? ''}</small>`
                return gloss(p.c) ? html`<button type="button" key=${i} onClick=${() => open(p.c)}>${body}</button>` : html`<div key=${i}>${body}</div>`
              })}</div>
            <p class="why">${sense && sound ? `${sense.c} zeigt die Bedeutung (${sense.de}), ${sound.c} den ungefähren Klang${sound.py ? ` (${sound.py})` : ''}.` : `${inside.map((p) => `${p.c}${p.de ? ` (${p.de})` : ''}`).join(' + ')}. Eine Merkhilfe, nicht immer die geschichtliche Herkunft.`}</p>`
            : html`<p class="muted">Lern dieses Zeichen als Ganzes. Es hat keine Teile, die beim Merken helfen.</p>`
        }`
      }
      ${fam.length > 0 && html`<h2>Wortfamilie: ${fam.length} ${fam.length === 1 ? 'Wort' : 'Wörter'} mit <${Zh}>${zh}</${Zh}></h2><ul class="list words">${fam.map((x) => html`<${WordRow} key=${x.hanzi} w=${x} />`)}</ul>`}
      ${single && html`<div class="row"><button type="button" onClick=${() => go(`schreiben-${encodeURIComponent(zh)}`)}>Schreiben üben</button></div>`}
    </main>`
}
