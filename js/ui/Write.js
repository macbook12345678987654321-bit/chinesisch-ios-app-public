import { html } from '../lib/html.js'
import HanziWriter from '../vendor/hanzi-writer.js'
import { useEffect, useRef, useState } from '../vendor/preact-hooks.js'
import { WORDS } from '../content/course.js'
import { playWord, quiet } from '../lib/audio.js'
import { dataUrl } from '../lib/data.js'
import { countAnswer, useStore } from '../lib/store.js'
import { Icon, Pinyin, Play, Top, Zh } from './bits.js'

let data = null
const strokes = () =>
  (data ??= fetch(dataUrl('strokes'))
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.json()
    })
    .catch((e) => {
      data = null
      throw e
    }))

const ALL = (() => {
  const m = new Map()
  for (const w of WORDS) for (const c of w.hanzi) if (!m.has(c)) m.set(c, w)
  return m
})()

export function Write({ start }) {
  const { cards } = useStore()
  const learned = [...ALL].filter(([, w]) => cards[`r:${w.hanzi}`]).map(([c]) => c)
  const list = learned.length ? learned : [...ALL.keys()].slice(0, 12)
  const [c, setC] = useState(start && ALL.has(start) ? start : list[0])
  const box = useRef(null),
    writer = useRef(null)
  const [msg, setMsg] = useState('Zeichne die Striche in der richtigen Reihenfolge.')
  const w = ALL.get(c)

  const quiz = () => {
    setMsg('Zeichne die Striche in der richtigen Reihenfolge.')
    void writer.current?.quiz({
      showHintAfterMisses: 2,
      onComplete: ({ totalMistakes }) => {
        setMsg(totalMistakes ? `Geschafft, mit ${totalMistakes} Fehlversuch${totalMistakes > 1 ? 'en' : ''}.` : 'Fehlerfrei geschrieben.')
        countAnswer()
        quiet(playWord(w))
      },
    })
  }
  useEffect(() => {
    const el = box.current,
      css = getComputedStyle(el),
      size = el.clientWidth
    el.replaceChildren()
    const hw = HanziWriter.create(el, c, {
      width: size,
      height: size,
      padding: size * 0.06,
      showCharacter: false,
      showOutline: true,
      drawingWidth: 26,
      strokeAnimationSpeed: 1.2,
      delayBetweenStrokes: 150,
      strokeColor: css.getPropertyValue('--ink').trim(),
      outlineColor: css.getPropertyValue('--line').trim(),
      drawingColor: css.getPropertyValue('--blue').trim(),
      highlightColor: css.getPropertyValue('--seal').trim(),
      charDataLoader: (ch, ok, fail) => {
        strokes().then((s) => ok(s[ch]), fail)
      },
      onLoadCharDataError: () => setMsg('Die Strichdaten konnten nicht geladen werden.'),
    })
    writer.current = hw
    quiz()
    return () => {
      hw.cancelQuiz()
      writer.current = null
      el.replaceChildren()
    }
  }, [c])

  return html`<main><${Top} title="Schreiben" />
      <div class="writehead"><${Play} word=${w} /><p><${Zh}>${w.hanzi}</${Zh}> <${Pinyin} syls=${w.syls} /><small>${w.de}</small></p></div>
      <div class="grid-box"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 50H100M50 0V100M0 0L100 100M100 0L0 100" /></svg><div ref=${box} class="pad" role="img" aria-label=${`Schreibfeld für ${c}`} /></div>
      <p class="muted center" role="status">${msg}</p>
      <div class="row"><button type="button" onClick=${() => {
        writer.current?.cancelQuiz()
        void writer.current?.animateCharacter({
          onComplete: () =>
            setTimeout(() => {
              void writer.current?.hideCharacter()
              quiz()
            }, 700),
        })
      }}><${Icon} n="write" />Vormachen</button><button type="button" onClick=${quiz}>Neu beginnen</button></div>
      <h2>${learned.length ? 'Deine Zeichen' : 'Zum Ausprobieren'}</h2>
      <div class="chars">${list.map(
        (x) =>
          html`<button type="button" key=${x} aria-pressed=${x === c} onClick=${() => {
            setC(x)
            scrollTo({ top: 0 })
          }}><${Zh}>${x}</${Zh}></button>`,
      )}</div>
    </main>`
}
