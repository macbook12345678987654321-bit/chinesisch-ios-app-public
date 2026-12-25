import { html } from '../lib/html.js'
import { useEffect, useState } from '../vendor/preact-hooks.js'
import { WORDS } from '../content/course.js'
import { playWord, quiet, stop } from '../lib/audio.js'
import { check } from '../lib/pinyin.js'
import { dueCards, preview, Rating, review } from '../lib/srs.js'
import { countAnswer, getState, update } from '../lib/store.js'
import { go, Pinyin, Play, SpokenHint, Zh } from './bits.js'
import { Progress, TypeBox } from './Session.js'
import { Brief } from './Signs.js'

const ASK = { r: 'Lies laut und übersetze', l: 'Hör zu und übersetze', p: 'Schreib es in Pinyin' }
const days = (n) => (n === 1 ? '1 Tag' : n < 60 ? `${n} Tage` : `${Math.round(n / 30)} Monate`)
const BATCH = 40

export function Review() {
  // Gleiche Wörter nicht direkt hintereinander: erst Lesen, dann Hören, dann Schreiben
  const [queue, setQueue] = useState(() =>
    dueCards(getState().cards)
      .slice(0, BATCH)
      .sort((a, b) => 'rlp'.indexOf(a.skill) - 'rlp'.indexOf(b.skill)),
  )
  const [pos, setPos] = useState(0)
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [typed, setTyped] = useState(null)
  const c = queue[pos]
  useEffect(() => stop, [])
  useEffect(() => {
    if (c?.skill === 'l') quiet(playWord(c.word))
  }, [pos])

  if (!c) {
    const left = dueCards(getState().cards).length
    return html`<div class="session"><div class="stage done"><div class="seal" aria-hidden="true"><${Zh}>好</${Zh}></div>
        <h2>${queue.length ? 'Runde geschafft' : 'Heute ist nichts fällig'}</h2>
        <p class="muted">${left ? `Noch ${left} Karten fällig.` : 'Alles wiederholt. Morgen geht es weiter.'}</p></div>
        <footer class="foot"><button type="button" class="primary" onClick=${() => go('heute')}>Fertig</button></footer></div>`
  }
  const w = c.word
  const twins = WORDS.filter((x) => x !== w && x.syls.map((s) => s.base + s.tone).join() === w.syls.map((s) => s.base + s.tone).join())
  const rate = (g) => {
    if (!c.again) update((s) => ({ cards: review(s.cards, c.id, g) })) // nur der erste Versuch zählt für die Planung
    countAnswer()
    if (g === Rating.Again) setQueue([...queue, { ...c, again: true }])
    setPos(pos + 1)
    setOpen(false)
    setText('')
    setTyped(null)
  }
  const show = () => {
    setOpen(true)
    if (c.skill !== 'l') quiet(playWord(w))
  }
  const d = preview(getState().cards, c.id)
  return html`<div class="session">
      <${Progress} value=${pos} max=${queue.length} onClose=${() => go('heute')} />
      <div class="stage">
        <h2>${ASK[c.skill]}</h2>
        <div class="card ask">
          ${(c.skill === 'r' || open) && html`<p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p>`}
          ${c.skill === 'l' && !open && html`<${Play} word=${w} big />`}
          ${c.skill === 'p' && html`<p class="de">${w.de}</p>`}
          ${
            open &&
            html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p><${SpokenHint} w=${w} />${c.skill !== 'p' && html`<p class="de">${w.de}</p>`}<${Play} word=${w} />
            ${c.skill === 'l' && twins.length > 0 && html`<p class="muted">Klingt gleich: ${twins.map((t) => `${t.hanzi} ${t.de}`).join('; ')}</p>`}<${Brief} zh=${w.hanzi} />`
          }
        </div>
        ${
          c.skill === 'p' &&
          !open &&
          html`<${TypeBox} text=${text} setText=${setText} disabled=${false} submit=${() => {
            setTyped(check(text, w.hanzi, w.syls))
            show()
          }} />`
        }
        ${typed && html`<p class="verdict" role="status">${typed === 'exact' ? 'Richtig geschrieben.' : typed === 'tones' ? `Silben richtig, Töne nicht. Du hast „${text}“ geschrieben.` : `Du hast „${text}“ geschrieben.`}</p>`}
      </div>
      <footer class="foot">
        ${
          !open
            ? c.skill !== 'p' && html`<button type="button" class="primary" onClick=${show}>Lösung zeigen</button>`
            : typed && typed !== 'exact'
              ? html`<button type="button" class="primary" onClick=${() => rate(typed === 'tones' && !c.again ? Rating.Hard : Rating.Again)}>Weiter</button>`
              : html`<div class="grades">${[
                  [Rating.Again, 'Vergessen'],
                  [Rating.Hard, 'Mühsam'],
                  [Rating.Good, 'Gewusst'],
                  [Rating.Easy, 'Leicht'],
                ].map(
                  ([g, l]) =>
                    html`<button type="button" key=${g} onClick=${() => rate(g)}><b>${l}</b><small>${c.again ? 'nur üben' : g === Rating.Again ? 'gleich' : days(d[g])}</small></button>`,
                )}</div>`
        }
      </footer>
    </div>`
}
