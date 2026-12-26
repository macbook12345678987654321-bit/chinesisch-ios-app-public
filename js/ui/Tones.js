import { html } from '../lib/html.js'
import { useEffect, useRef, useState } from '../vendor/preact-hooks.js'
import { WORDS } from '../content/course.js'
import { bytes, pack, packOf, playKey, playRaw, playWord, quiet, stop } from '../lib/audio.js'
import { accuracy, hasRecording, pick, toneQuestion } from '../lib/exercises.js'

import { canRecord, startTake } from '../lib/mic.js'
import { contour } from '../lib/pitch.js'
import { countAnswer, getState, update, useStore } from '../lib/store.js'
import { go, Icon, Pinyin, ToneMark, Top, TONE_NAMES, Zh } from './bits.js'
import { Tests } from './Practice.js'
import { Options, Progress, toneLabel, ToneOption } from './Session.js'

const TIPS = {
  '2-3': 'Ton 2 steigt sofort los, Ton 3 bleibt erst lange tief. Achte auf den Anfang.',
  '1-4': 'Beide beginnen hoch. Ton 1 bleibt oben, Ton 4 stürzt ab. Achte auf das Ende.',
  '1-2': 'Ton 1 ist von Anfang an oben, Ton 2 kommt erst dort an.',
  '3-4': 'Ton 4 beginnt hoch, Ton 3 beginnt schon tief.',
  '2-4': 'Genau gegenläufig: Ton 2 fragt „Ja?“, Ton 4 befiehlt „Nein!“.',
  '1-3': 'Ganz oben gegen ganz unten: Vergleiche die Höhe, nicht die Bewegung.',
}

export function Tones() {
  const { confusion } = useStore()
  const pairs = new Map()
  for (const [k, n] of Object.entries(confusion)) {
    const [a, b] = k.split('>')
    if (a !== b) {
      const p = [a, b].sort().join('-')
      pairs.set(p, (pairs.get(p) ?? 0) + n)
    }
  }
  const worst = [...pairs].filter(([p]) => TIPS[p]).sort((a, b) => b[1] - a[1])[0]
  return html`<main><${Top} title="Üben" />
      <h2>Verstehen und sprechen</h2>
      <section class="modes">
        <button type="button" onClick=${() => go('gespraeche')}><span><${Icon} n="talk" size=${36} /></span><b>Gespräche</b><small>Alltag zum Zuhören</small></button>
        <button type="button" onClick=${() => go('saetze-hoeren')}><span><${Icon} n="ear" size=${36} /></span><b>Sätze hören</b><small>Echte Sprecher, Alltagstempo</small></button>
        <button type="button" onClick=${() => go('dialoge')}><span><${Icon} n="talk" size=${36} /></span><b>Dialoge</b><small>Zuhören, Fragen beantworten</small></button>
        <button type="button" onClick=${() => go('saetze-sprechen')}><span><${Icon} n="mic" size=${36} /></span><b>Sätze sprechen</b><small>Dich mit dem Vorbild vergleichen</small></button>
      </section>
      <h2>Wörter verstehen</h2>
      <button type="button" class="tile" onClick=${() => go('aufbau')}><span><b>Aufbau lernen</b><small>Erst einzelne Zeichen, dann ganze Wörter daraus</small></span><span class="tilezh"><${Zh}>女+子</${Zh}></span></button>
      <button type="button" class="tile" onClick=${() => go('bausteine')}><span><b>Wortbausteine</b><small>Zum Nachschlagen: Wörter, Radikale, Klangteile, Familien</small></span><span class="tilezh"><${Zh}>氵+可</${Zh}></span></button>
      <button type="button" class="tile" onClick=${() => go('auswendig')}><span><b>Aus dem Kopf schreiben</b><small>Deutsch lesen, Zeichen ohne Vorlage zeichnen</small></span><span class="tilezh"><${Icon} n="write" size=${30} /></span></button>
      <h2>Töne</h2>
      <section class="modes">
        <button type="button" onClick=${() => go('toene-einzeln')}><span><${ToneMark} tone=${2} size=${44} /></span><b>Einzelne Töne</b><small>Zwei Stimmen, vier Töne</small></button>
        <button type="button" onClick=${() => go('toene-paare')}><span><${ToneMark} tone=${2} size=${44} /><${ToneMark} tone=${4} size=${44} /></span><b>Tonpaare</b><small>So kommen Töne in Wörtern vor</small></button>
        <button type="button" onClick=${() => go('nachsprechen')}><span><${Icon} n="mic" size=${36} /></span><b>Tonkurve</b><small>Deine Tonkurve neben dem Vorbild</small></button>
      </section>
      <section><h2>So gut hörst du</h2>
        <ul class="bars">${[1, 2, 3, 4].map((t) => {
          const a = accuracy(confusion, t)
          return html`<li key=${t}><${ToneMark} tone=${t} /><span>Ton ${t}, ${TONE_NAMES[t]}</span><div><i class=${`b${t}`} style=${{ width: `${a.rate * 100}%` }} /></div><b>${a.n ? `${Math.round(a.rate * 100)} %` : '–'}</b></li>`
        })}</ul>
        ${worst ? html`<p class="tip"><b>Du verwechselst oft Ton ${worst[0].replace('-', ' und ')}.</b> ${TIPS[worst[0]]}</p>` : html`<p class="muted">Nach der ersten Runde siehst du hier, welche Töne du verwechselst. Der Trainer fragt die schwachen dann häufiger ab.</p>`}
      </section>
      <${Tests} />
    </main>`
}

const ROUND = 15
export function ToneDrill({ mode }) {
  const [q, setQ] = useState(() => toneQuestion(mode, getState().confusion))
  const [n, setN] = useState(0),
    [hits, setHits] = useState(0)
  const [chosen, setChosen] = useState(null)
  const next = useRef(null)
  useEffect(() => stop, [])
  useEffect(() => {
    if (n < ROUND) quiet(playKey(q.pack, q.key))
  }, [q])
  useEffect(() => {
    if (chosen !== null) next.current?.focus({ preventScroll: true })
  }, [chosen])
  const right = q.tones.join()
  if (n >= ROUND)
    return html`<div class="session"><div class="stage done"><div class="seal" aria-hidden="true"><${Zh}>听</${Zh}></div><h2>${hits} von ${ROUND} richtig</h2><p class="muted">Kurze Runden an vielen Tagen bringen mehr als eine lange.</p></div>
      <footer class="foot"><button type="button" class="primary" onClick=${() => {
        setN(0)
        setHits(0)
        setQ(toneQuestion(mode, getState().confusion))
      }}>Noch eine Runde</button><button type="button" class="plain" onClick=${() => go('toene')}>Fertig</button></footer></div>`
  const answer = (i) => {
    const a = q.opts[i],
      ok = a.join() === right
    setChosen(i)
    if (ok) setHits(hits + 1)
    update((s) => {
      const c = { ...s.confusion }
      q.tones.forEach((t, k) => {
        const key = `${t}>${a[k]}`
        c[key] = (c[key] ?? 0) + 1
      })
      return { confusion: c }
    })
    countAnswer()
  }
  const wrong = chosen !== null && q.opts[chosen].join() !== right
  const diff = wrong ? q.tones.map((t, k) => [t, q.opts[chosen][k]].sort().join('-')).find((k) => TIPS[k]) : undefined
  return html`<div class="session"><${Progress} value=${n} max=${ROUND} onClose=${() => go('toene')} />
      <div class=${chosen === null ? 'stage room' : 'stage'}><h2>Welche Melodie hörst du?</h2>
        <div class="card ask"><button type="button" class="play big" aria-label="Anhören" onClick=${() => quiet(playKey(q.pack, q.key))}><${Icon} n="play" size=${34} /></button><p class="de">${chosen === null ? 'Hör so oft du willst' : html`<span lang="zh-Hans">${q.label}</span>`}</p>${chosen !== null && q.de && html`<p class="muted">${q.de}</p>`}</div>
        <${Options} grid opts=${q.opts} chosen=${chosen} right=${(o) => o.join() === right} name=${toneLabel} render=${(o) => html`<${ToneOption} tones=${o} />`} onPick=${answer} />
      </div>
      ${
        chosen !== null &&
        html`<footer class=${wrong ? 'foot row1 bad' : 'foot row1 ok'}><p role="status"><b>${wrong ? 'Noch nicht' : 'Richtig'}</b>${diff && html`<span>${TIPS[diff]}</span>`}</p>
        <button type="button" ref=${next} class="primary" onClick=${() => {
          setChosen(null)
          setN(n + 1)
          setQ(toneQuestion(mode, getState().confusion))
        }}>Weiter</button></footer>`
      }
    </div>`
}

async function analyse(buf) {
  const pcm = await new OfflineAudioContext(1, 1, 22050).decodeAudioData(buf.slice(0))
  return contour(pcm.getChannelData(0), pcm.sampleRate)
}

function Curves({ model, mine }) {
  const W = 320,
    H = 170
  const all = [model, mine].flatMap((c) => c?.semis.filter((v) => v !== null) ?? [])
  const hi = Math.max(6, ...all) + 1,
    lo = Math.min(-6, ...all) - 1
  const line = (c) => {
    let d = '',
      pen = false
    c.semis.forEach((v, i) => {
      if (v === null) {
        pen = false
        return
      }
      d += `${pen ? 'L' : 'M'}${(12 + (i / (c.semis.length - 1)) * (W - 24)).toFixed(1)} ${(((hi - v) / (hi - lo)) * H).toFixed(1)}`
      pen = true
    })
    return d
  }
  return html`<svg class="curves" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label="Tonkurven im Vergleich">
      <path class="mid" d=${`M0 ${(hi / (hi - lo)) * H}H${W}`} />
      ${model && html`<path class="model" d=${line(model)} />`}${mine && html`<path class="mine" d=${line(mine)} />`}
    </svg>`
}

export function Speak() {
  const { cards } = useStore()
  const pool = () => {
    const l = WORDS.filter((w) => cards[`r:${w.hanzi}`] && hasRecording(w))
    return l.length > 5 ? l : WORDS.filter((w) => w.unit <= 3 && hasRecording(w))
  }
  const [w, setW] = useState(() => pick(pool()))
  const [model, setModel] = useState(null),
    [mine, setMine] = useState(null)
  const [state, setState] = useState('bereit')
  const [msg, setMsg] = useState('')
  const take = useRef(null)
  const rec = useRef(null)
  const alive = useRef(true)

  useEffect(() => {
    let on = true
    setModel(null)
    setMine(null)
    setMsg('')
    take.current = null
    quiet(playWord(w))
    pack(packOf(w))
      .then((p) => analyse(bytes(p[w.hanzi])))
      .then((c) => on && setModel(c))
      .catch(() => on && setMsg('Das Vorbild konnte nicht geladen werden.'))
    return () => {
      on = false
    }
  }, [w])
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      stop()
      rec.current?.stop()
    }
  }, [])

  async function record() {
    setMsg('')
    setMine(null)
    setState('rechnet')
    try {
      const t = await startTake(4000)
      if (!alive.current) return t.stop() // inzwischen verlassen
      rec.current = t
      setState('nimmt auf')
      const got = await t.result
      if (!alive.current) return
      setState('rechnet')
      take.current = got
      const c = await analyse(got.buf).catch(() => {
        throw new Error('Die Aufnahme ließ sich nicht auswerten. Versuch es noch einmal.')
      })
      setMine(c)
      if (!c) setMsg('Ich habe keine Stimme erkannt. Sprich etwas lauter und näher am Mikrofon.')
    } catch (e) {
      setMsg(e.message)
    }
    setState('bereit')
  }
  const hint =
    model &&
    mine &&
    (mine.range < model.range * 0.6
      ? 'Deine Kurve ist flacher als das Vorbild. Übertreib ruhig: hohe Töne höher, tiefe tiefer.'
      : 'Dein Tonumfang reicht aus. Vergleiche jetzt die Form: Wo steigt, wo fällt die Kurve?')
  return html`<div class="session"><div class="progress"><button type="button" class="icon" aria-label="Beenden" onClick=${() => go('toene')}><${Icon} n="close" /></button></div>
      <div class="stage"><h2>Sprich nach</h2>
        <div class="card ask"><p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p><p class="pinyin"><${Pinyin} syls=${w.syls} /></p><p class="muted">${w.de}</p></div>
        <div class="card plot"><${Curves} model=${model} mine=${mine} />
          <p class="key"><span class="kmodel">Vorbild${model && `: ${Math.round(model.range)} Halbtöne`}</span><span class="kmine">Du${mine && `: ${Math.round(mine.range)} Halbtöne`}</span></p></div>
        ${hint && html`<p class="tip" role="status">${hint}</p>`}
        ${msg && html`<p class="tip" role="alert">${msg}</p>`}
        ${!canRecord && html`<p class="tip">Dieser Browser erlaubt hier keine Aufnahme. In der installierten App auf dem Home-Bildschirm geht es.</p>`}
      </div>
      <footer class="foot"><div class="speak">
        <button type="button" onClick=${() => quiet(playWord(w))}><${Icon} n="play" />Vorbild</button>
        <button type="button" class=${state === 'nimmt auf' ? 'rec on' : 'rec'} disabled=${!canRecord || state === 'rechnet'} onClick=${() => (state === 'nimmt auf' ? rec.current?.stop() : void record())}><${Icon} n=${state === 'nimmt auf' ? 'stop' : 'mic'} size=${30} /><span>${state === 'nimmt auf' ? 'Stopp' : 'Aufnehmen'}</span></button>
        <button type="button" disabled=${!mine} onClick=${() => take.current && quiet(playRaw(take.current.buf, take.current.type))}><${Icon} n="play" />Du</button>
      </div><button type="button" class="plain" disabled=${state !== 'bereit'} onClick=${() => setW(pick(pool().filter((x) => x !== w)))}>Nächstes Wort</button></footer>
    </div>`
}
