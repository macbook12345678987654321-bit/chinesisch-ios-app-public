import { html } from '../lib/html.js'
import { useEffect, useRef, useState } from '../vendor/preact-hooks.js'

import { playHuman, playLines, playRaw, playSentence, playVoice, quiet, stop } from '../lib/audio.js'
import { canRecord, startTake } from '../lib/mic.js'
import { Icon, Sentence, Zh } from './bits.js'

/** Einen Satz sprechen und die eigene Aufnahme direkt mit echten Stimmen vergleichen. Alles bleibt auf dem Gerät. */
export function Say({ s, before = [], finish, skip }) {
  const [state, setState] = useState('bereit')
  const [take, setTake] = useState(null)
  const [msg, setMsg] = useState(''),
    [over, setOver] = useState(false)
  const live = useRef(null),
    alive = useRef(true)

  useEffect(() => {
    alive.current = true
    quiet(before.length ? playLines(before) : model())
    return () => {
      alive.current = false
      live.current?.stop()
      stop()
    }
  }, [])
  const model = (speed = 1) => (s.voice ? playVoice(s.tokens.join(''), speed) : playHuman(s.tokens))
  const end = (ok) => {
    stop()
    setOver(true)
    finish(ok)
  }
  const compare = async (t) => {
    if (await model()) await playRaw(t.buf, t.type)
  }

  async function record() {
    setMsg('')
    setTake(null)
    setState('wartet')
    try {
      const t = await startTake(12000)
      if (!alive.current) return t.stop()
      live.current = t
      setState('nimmt auf')
      const got = await t.result
      live.current = null
      if (alive.current) {
        setTake(got)
        quiet(compare(got))
      }
    } catch (e) {
      if (alive.current) setMsg(e.message)
    }
    if (alive.current) setState('bereit')
  }
  const idle = state === 'bereit'
  return html`
      <h2>${before.length ? 'Antworte laut' : 'Sprich den Satz'}</h2>
      ${before.map((l, i) => html`<p key=${i} class="cue"><button type="button" class="play" aria-label="Anhören" onClick=${() => quiet(playLines([l]))}><${Icon} n="play" size=${22} /></button><span><${Zh}>${l.tokens.join('')}</${Zh}><small>${l.de}</small></span></p>`)}
      <div class="card ask say"><${Sentence} tokens=${s.tokens} pinyin /><p class="muted">${s.de}</p>
        <div class="row"><button type="button" disabled=${!idle} onClick=${() => quiet(model())}>Echte Stimme<small>${s.voice ? 'ganzer Satz' : 'Wort für Wort'}</small></button>${s.voice ? html`<button type="button" disabled=${!idle} onClick=${() => quiet(model(0.7))}>Langsam<small>dieselbe Stimme</small></button>` : html`<button type="button" disabled=${!idle} onClick=${() => quiet(playSentence(s.tokens))}>Computer<small>flüssig</small></button>`}</div>
      </div>
      ${msg && html`<p class="tip" role="alert">${msg}</p>`}
      ${
        !over &&
        html`<div class="sayfoot">
        ${take && idle && html`<p class="muted center">Klingst du wie das Vorbild? Achte vor allem auf die Töne.</p>`}
        <div class="speak">
          <button type="button" disabled=${!take || !idle} onClick=${() => take && quiet(playRaw(take.buf, take.type))}><${Icon} n="play" />Du</button>
          <button type="button" class=${state === 'nimmt auf' ? 'rec on' : 'rec'} disabled=${state === 'wartet' || !canRecord} onClick=${() => (state === 'nimmt auf' ? live.current?.stop() : void record())}><${Icon} n=${state === 'nimmt auf' ? 'stop' : 'mic'} size=${30} /><span>${state === 'nimmt auf' ? 'Fertig' : 'Aufnehmen'}</span></button>
          <button type="button" disabled=${!take || !idle} onClick=${() => take && quiet(compare(take))}><${Icon} n="play" />Vergleich</button>
        </div>
        ${take && idle && html`<div class="row"><button type="button" onClick=${() => end(false)}>Noch üben</button><button type="button" onClick=${() => end(true)}>Ja, passt</button></div>`}
        ${!canRecord && html`<p class="muted center">Dieser Browser erlaubt hier keine Aufnahme.</p>`}
        ${!take && html`<button type="button" class="plain" disabled=${!idle} onClick=${skip}>Gerade nicht sprechen</button>`}
      </div>`
      }
    `
}
