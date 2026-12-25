import { html } from '../lib/html.js'
import { useEffect, useRef, useState } from '../vendor/preact-hooks.js'
import { TALKS } from '../content/course.js'
import { playLines, quiet, stop } from '../lib/audio.js'
import { useStore } from '../lib/store.js'
import { go, Icon, Pinyin, Play, Sentence, Top, Zh } from './bits.js'
import { talkKey } from './Practice.js'

export function Talks() {
  const { lessons } = useStore()
  return html`<main><${Top} title="Gespräche" back="toene" />
      <p class="muted">Alltag zum Zuhören, mit den Wörtern bis HSK 2. Was darüber hinausgeht, siehst du vorher als neues Wort.</p>
      <ol class="units">${TALKS.map((t) => {
        const d = !!lessons[talkKey(t.no)]
        return html`<li key=${t.no}><button type="button" class=${d ? 'complete' : ''} onClick=${() => go(`gespraech-${t.no}`)}><span class="no">${d ? html`<${Icon} n="check" />` : t.no}</span><span><b>${t.title}</b><small>${t.intro}</small><small>${t.dialog.length} Sätze, ${t.fresh.length} neue Wörter</small></span><${Icon} n="right" size=${20} /></button></li>`
      })}</ol>
    </main>`
}

const ROLES = { 店员: 'Verkäufer', 司机: 'Fahrer', 服务员: 'Bedienung', 路人: 'Passant', 医生: 'Arzt', 快递员: 'Paketbote', 前台: 'Rezeption', 妈妈: 'Mama', 房东: 'Vermieterin', 理发师: 'Friseur', 乘客: 'Fahrgast', 安娜: 'Anna', 李明: 'Li Ming', 小雨: 'Xiaoyu', 小王: 'Xiao Wang' }
const Who = ({ n }) => html`<${Zh}>${n}</${Zh}> ${ROLES[n]}`

export function Talk({ no }) {
  const s = useStore(),
    t = TALKS[no - 1]
  const [line, setLine] = useState(null),
    [on, setOn] = useState(false),
    [text, setText] = useState(false),
    [py, setPy] = useState(s.settings.pinyin === 'immer'),
    [de, setDe] = useState(false)
  const turn = useRef(0)
  useEffect(() => stop, [])
  const play = (speed) => {
    const id = ++turn.current // „Langsam“ während der Wiedergabe: nur der letzte Start räumt auf
    setOn(true)
    quiet(
      playLines(t.dialog, speed, setLine).finally(() => {
        if (id !== turn.current) return
        setOn(false)
        setLine(null)
      }),
    )
  }
  return html`<main><${Top} title=${t.title} back="gespraeche" /><p class="muted">${t.intro}</p>
      ${t.fresh.length > 0 && html`<h2>Neue Wörter</h2><ul class="list fresh">${t.fresh.map((w) => html`<li key=${w.hanzi}><${Play} word=${w} /><${Zh}>${w.hanzi}</${Zh}><span><${Pinyin} syls=${w.syls} /><small>${w.de}</small></span></li>`)}</ul>`}
      <h2>Zuhören</h2>
      <div class="card ask">
        <div class="hearrow"><button type="button" class="play big" aria-label=${on ? 'Stopp' : 'Gespräch anhören'} onClick=${() => (on ? stop() : play(1))}><${Icon} n=${on ? 'stop' : 'play'} size=${34} /></button><button type="button" class="slow" onClick=${() => play(0.7)}>Langsam</button></div>
        <p class="muted" aria-live="off">${line === null ? `${t.dialog.length} Sätze` : `Satz ${line + 1} von ${t.dialog.length}`}</p>
      </div>
      <div class="toggles"><label><input type="checkbox" checked=${text} onChange=${(e) => setText(e.target.checked)} />Text</label>${text && html`<label><input type="checkbox" checked=${py} onChange=${(e) => setPy(e.target.checked)} />Pinyin</label><label><input type="checkbox" checked=${de} onChange=${(e) => setDe(e.target.checked)} />Deutsch</label>`}</div>
      ${
        text
          ? html`<div class="dialog">${t.dialog.map((l, i) => html`<div key=${i} class=${`line${l.who === t.dialog[0].who ? '' : ' other'}${line === i ? ' now' : ''}`}><${Play} line=${l} /><div><small><${Who} n=${l.who} /></small><${Sentence} tokens=${l.tokens} pinyin=${py} />${de && html`<p class="muted">${l.de}</p>`}</div></div>`)}</div>`
          : html`<p class="muted gapped">Hör erst ein- oder zweimal ohne Text zu. Dann beantworte die Fragen oder lies mit.</p>`
      }
      <button type="button" class="primary" onClick=${() => go(`gespraechsfragen-${no}`)}>Fragen beantworten</button>
      <h2>Selbst mitsprechen</h2>
      <div class="row">${[...new Set(t.dialog.map((l) => l.who))].map((w, i) => html`<button type="button" key=${w} onClick=${() => go(`gespraechsrolle-${no}-${i}`)}><span><${Who} n=${w} /> sprechen</span></button>`)}</div>
      <p class="muted">Die Stimmen kommen vom Computer, jeder Satz ist am Stück gesprochen.</p>
    </main>`
}
